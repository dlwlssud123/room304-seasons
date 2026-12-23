local engine = require("logic.engine")
local rng = require("logic.rng")

local function new(events, shelf)
    local catalog = {
        students = {{id = "s", traits = {"night"}, start = {money = 9, mental = 7, grade = 9}}},
        characters = {{id = "z"}, {id = "a"}}, events = events
    }
    return assert(engine.new(catalog, rng.new(0), shelf))
end

local function step(r, kind, index)
    local result, err = engine.step(r, {kind = kind, index = index})
    if err then error(err.code .. " " .. err.path) end
    assert(result == r)
end

local function reject(r, kind, index, code)
    local state, phase = r.rng.state, r.phase
    local result, err = engine.step(r, {kind = kind, index = index})
    assert(not result and err.code == code and err.path)
    assert(state == r.rng.state and phase == r.phase)
end

assert(rng.new(0):next() == 1013904223 / 4294967296)
assert(rng.new(-1):next() == rng.new(4294967295):next())
assert(rng.new(4294967296):next() == rng.new(0):next())
assert(not rng.new(1.5))

local donor = {memo = {studentId = "first", generation = 1}}
local action = {
    key = "ask", req = {heirloom = "memo"}, lesson = "a", lessonMiss = "b",
    resource = "clinic", effects = {money = 9, bond = {z = 9}}, gainItem = "memo",
    setFlags = {"flag"}, schedule = {event = "late", after = 2},
    chance = {p = 0, fail = {effects = {money = -12, mental = -12, grade = -12, bond = {z = -9}}}}
}
local e = {id = "scene", req = {heirloom = "memo", trait = "night"},
    choices = {{req = {flags = {"flag"}}}, action, {}, {}, {}}}
local r = new({e}, donor)
donor.memo.generation = 2
reject(r, "choose", 1, "BAD_PHASE")
reject(r, "focus", 0, "BAD_INDEX")
reject(r, "focus", 1.5, "BAD_INDEX")
reject(r, "focus", 5, "BAD_INDEX")
assert(not engine.help(r))
step(r, "focus", 1)
assert(r.stats.grade == 10 and r.focusChanges[2].delta == 1)
assert(#r.options == 4 and r.options[1].key == "ask" and r.options[2].key == 3 and r.options[4].key == 5)
reject(r, "choose", 5, "BAD_INDEX")
reject(r, "next", nil, "BAD_PHASE")
step(r, "choose", 1)
assert(r.failed and r.resultKey == "event.scene.choice.ask.fail.result")
assert(r.phase == "ending" and table.concat(r.causes, ",") == "money,mental,grade")
assert(r.endingKey == "ui.ending.money" and r.bond.z == -3)
assert(#r.inventory == 0 and not next(r.flags) and #r.pending == 0)
assert(#r.links == 1 and r.links[1].fromGeneration == 1 and r.links[1].turn == 1)
assert(r.learned[1] == "a" and r.missed[1] == "b")
local help = engine.help(r)
assert(#help == 2 and help[1].kind == "used" and help[2].resourceId == "clinic")
help[1].itemId = "other"
assert(engine.help(r)[1].itemId == "memo")
reject(r, "next", nil, "BAD_PHASE")

e.req, action.chance.p = nil, 1
r = new({e}, donor)
step(r, "focus", 1)
step(r, "choose", 2)
assert(#r.links == 0 and #r.help == 0)
r = new({e}, donor)
step(r, "focus", 1)
step(r, "choose", 1)
assert(not r.failed and r.flags.flag and r.owned.memo and r.bond.z == 5)
assert(r.stats.money == 10 and r.pending[1].sem == 3 and #r.links == 1)
assert(r.help[3].kind == "gained" and r.help[3].itemId == "memo")

-- A later matching trait wins over a shelf item without changing ordinary keys.
local personal = {id = "personal", choices = {
    {}, {req = {heirloom = "memo"}}, {}, {}, {}, {req = {trait = "other"}},
    {req = {trait = "night"}, effects = {money = -2}}, {req = {trait = "night"}}
}}
local function draw_for(traits, shelf)
    local run = new({personal}, shelf)
    run.traits = traits
    step(run, "focus", 1)
    return run
end
local own = draw_for({night = true}, donor)
assert(#own.options == 4 and own.options[4].trait == "night")
for i, key in ipairs({1, 3, 4, 7}) do assert(own.options[i].key == key) end
step(own, "choose", 4)
assert(own.stats.money == 7 and #own.links == 0 and own.resultKey == "event.personal.choice.7.result")
local inherited = draw_for({}, donor)
assert(#inherited.options == 4 and inherited.options[2].heirloom == "memo")
local plain = draw_for({})
assert(#plain.options == 3 and plain.options[3].key == 4)
personal.choices = {{req = {trait = "night"}}, {req = {heirloom = "memo"}}}
assert(draw_for({night = true}, donor).event.id == "exam")

local events = {}
for i = 1, 5 do events[i] = {id = "e" .. i, weight = 0, choices = {{}, {}}} end
events[1].req = {minSem = 2, maxSem = 2, bondMin = {z = 1}, bondMax = {z = 1},
    flags = {"open"}, notFlags = {"shut"}}
events[2].choices[1].effects = {bond = {z = 1}}
events[2].choices[1].setFlags = {"open"}
r = new(events)
for i = 1, 5 do r.pending[i] = {id = events[i].id, sem = 1} end
step(r, "focus", 1)
for i = 2, 4 do
    assert(r.event.id == "e" .. i and r.scheduled)
    step(r, "choose", 1)
    step(r, "next")
end
assert(#r.pending == 2 and r.pending[1].id == "e1")
step(r, "focus", 2)
assert(r.event.id == "e1")
step(r, "choose", 1)
step(r, "next")
assert(r.event.id == "e5" and #r.pending == 0)

local lessons = {
    {lesson = "a", lessonMiss = "b", gainItem = "memo"},
    {lesson = "b", lessonMiss = "a", gainItem = "memo"},
    {lesson = "b", lessonMiss = "d"}, {lesson = "c", lessonMiss = "e"}
}
events = {{id = "closed", choices = {{}, {req = {heirloom = "memo"}}}}}
for i, choice in ipairs(lessons) do
    table.insert(events, {id = "lesson" .. i, weight = 0, choices = {choice, {}}})
end
r = new(events)
for i = 1, 4 do r.pending[i] = {id = "lesson" .. i, sem = 1} end
for i = 1, 4 do
    if r.phase == "focus" then step(r, "focus", 1) end
    step(r, "choose", 1)
    if i == 2 then assert(not r.gainedId and #r.inventory == 1) end
    step(r, "next")
end
assert(r.fillers == 1 and r.event.id == "exam" and not r.scheduled)
assert(table.concat(r.learned) == "abc" and table.concat(r.missed) == "de")
assert(table.concat(engine.reflections(r).learned) == "bc" and engine.reflections(r).missed[1] == "e")

local function final(grade, money, bond, loss)
    local run = new({{id = "last", choices = {{effects = {money = loss}}, {}}}})
    run.sem, run.turn = 8, 2
    run.stats.grade, run.stats.money = grade - 2, money
    run.bond.z, run.bond.a = bond, bond
    step(run, "focus", 1)
    step(run, "choose", 1)
    assert(run.phase == "ending")
    return run
end
assert(final(8, 8, 5, -8).endingKey == "ui.ending.money")
assert(final(8, 8, 4).friendId == "z")
assert(final(8, 8, 3).endingKey == "ui.ending.graduate_grade")
assert(final(7, 8, 3).endingKey == "ui.ending.graduate_money")
assert(final(7, 7, 3).endingKey == "ui.ending.graduate")
r = new({})
r.stats.money = 1
step(r, "focus", 3)
assert(r.phase == "ending" and not r.event and r.turn == 0 and r.fillers == 0)
assert(r.bond.a + r.bond.z == 1)
print("Engine OK")
