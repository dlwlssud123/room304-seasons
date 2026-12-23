local engine = {}
local stats = {"money", "mental", "grade"}
local focuses = {
    {grade = 2, mental = -1},
    {money = 2, grade = -1},
    {money = -1, mental = 1},
    {mental = 2, money = -1}
}
-- Same independent fallback as SAMPLE.events[2] in the reference engine.
local daily = {id = "exam", choices = {
    {effects = {mental = 1, grade = -1}},
    {effects = {grade = 1, mental = -1}}
}}

local function clamp(x, low, high)
    return math.min(high, math.max(low, x))
end

local function pick(r, list)
    return list[1 + math.floor(r.rng:next() * #list)]
end

local function check_end(r)
    for _, key in ipairs(stats) do
        if r.stats[key] == 0 then table.insert(r.causes, key) end
    end
    local ending = r.causes[1]
    if not ending then
        if r.sem ~= 8 or r.turn ~= 3 then return false end
        local best = 3
        for _, person in ipairs(r.catalog.characters) do
            if r.bond[person.id] > best then
                best, r.friendId = r.bond[person.id], person.id
            end
        end
        if r.friendId then ending = "friend"
        elseif r.stats.grade >= 8 then ending = "graduate_grade"
        elseif r.stats.money >= 8 then ending = "graduate_money"
        else ending = "graduate" end
    end
    r.endingKey, r.phase = "ui.ending." .. ending, "ending"
    return true
end

function engine.new(catalog, rng, shelf)
    if not catalog.students or #catalog.students == 0 then
        return nil, {code = "BAD_CATALOG", path = "students"}
    end
    local r = {
        catalog = catalog, rng = rng, phase = "focus", sem = 1, turn = 0,
        stats = {}, bond = {}, traits = {}, shelf = {}, flags = {}, pending = {},
        seen = {}, drawn = {}, fillers = 0, causes = {}, links = {}, help = {},
        learned = {}, learnedSet = {}, missed = {}, missedSet = {},
        inventory = {}, owned = {}, changes = {}, focusChanges = {}
    }
    local student = pick(r, catalog.students)
    r.studentId = student.id
    for _, key in ipairs(stats) do r.stats[key] = clamp(student.start[key], 0, 10) end
    for _, trait in ipairs(student.traits or {}) do r.traits[trait] = true end
    for _, c in ipairs(catalog.characters) do r.bond[c.id] = 0 end
    for id, donor in pairs(shelf or {}) do
        r.shelf[id] = {generation = donor.generation, studentId = donor.studentId}
    end
    check_end(r)
    return r
end

local function meets(r, req)
    if not req then return true end
    if r.sem < (req.minSem or 1) or r.sem > (req.maxSem or 8)
        or (req.trait and not r.traits[req.trait])
        or (req.heirloom and not r.shelf[req.heirloom]) then return false end
    for _, id in ipairs(req.flags or {}) do if not r.flags[id] then return false end end
    for _, id in ipairs(req.notFlags or {}) do if r.flags[id] then return false end end
    for id, n in pairs(req.bondMin or {}) do if r.bond[id] < n then return false end end
    for id, n in pairs(req.bondMax or {}) do if r.bond[id] > n then return false end end
    return true
end

-- Keep the original indices even when a trait replaces an earlier heirloom.
local function visible_indices(r, event)
    local indices, special, position = {}, nil, nil
    for i, c in ipairs(event.choices) do
        if meets(r, c.req) then
            if c.req and (c.req.trait or c.req.heirloom) then
                if not special or (c.req.trait and not event.choices[special].req.trait) then
                    special, position = i, #indices + 1
                end
            elseif #indices < 3 then
                table.insert(indices, i)
            end
        end
    end
    if special then table.insert(indices, position, special) end
    return indices
end

local function eligible(r, event)
    return not (event.once and r.seen[event.id]) and meets(r, event.req)
        and #visible_indices(r, event) >= 2
end

local function select_event(r)
    local reserved, available = {}, {}
    for _, p in ipairs(r.pending) do reserved[p.id] = true end
    local pool, total = {}, 0
    for _, e in ipairs(r.catalog.events) do
        local weight = e.weight or 10
        if reserved[e.id] then
            if eligible(r, e) then available[e.id] = e end
        elseif weight > 0 and not r.drawn[e.id] and eligible(r, e) then
            total = total + weight
            table.insert(pool, e)
        end
    end
    for i, p in ipairs(r.pending) do
        if p.sem <= r.sem and available[p.id] then
            table.remove(r.pending, i)
            return available[p.id], true
        end
    end
    -- Even an empty pool consumes one draw in JS.
    local roll = r.rng:next() * total
    for _, e in ipairs(pool) do
        roll = roll - (e.weight or 10)
        if roll < 0 then return e, false end
    end
    r.fillers = r.fillers + 1
    return daily, false
end

local function draw(r)
    local e, scheduled = select_event(r)
    if e ~= daily then r.seen[e.id], r.drawn[e.id] = true, true end
    r.event, r.scheduled, r.phase, r.options = e, scheduled, "event", {}
    for _, i in ipairs(visible_indices(r, e)) do
        local c = e.choices[i]
        local key = c.key or i
        local prefix = "event." .. e.id .. ".choice." .. key
        table.insert(r.options, {
            index = i, key = key, labelKey = c.labelKey or prefix .. ".label",
            hintKey = c.hintKey or (c.hint and prefix .. ".hint"),
            heirloom = c.req and c.req.heirloom, trait = c.req and c.req.trait
        })
    end
end

local function apply(r, fx)
    r.changes = {}
    local function change(target, key, delta, low, high, kind)
        if not delta then return end
        local before = target[key]
        target[key] = clamp(before + delta, low, high)
        if before ~= target[key] then
            table.insert(r.changes, {kind = kind, id = key, delta = target[key] - before})
        end
    end
    for _, key in ipairs(stats) do change(r.stats, key, fx[key], 0, 10, "stat") end
    -- Lua tables lose the author's property order for multi-character changes.
    if fx.bondOrder then
        for _, id in ipairs(fx.bondOrder) do change(r.bond, id, fx.bond[id], -3, 5, "bond") end
    elseif fx.bond then
        for _, c in ipairs(r.catalog.characters) do
            change(r.bond, c.id, fx.bond[c.id], -3, 5, "bond")
        end
    end
end

local function focus(r, index)
    local fx = focuses[index]
    if index == 3 and #r.catalog.characters > 0 then
        fx = {money = fx.money, mental = fx.mental, bond = {[pick(r, r.catalog.characters).id] = 1}}
    end
    apply(r, fx)
    r.focusIndex, r.focusChanges = index, r.changes
    if not check_end(r) then draw(r) end
end

local function note(r, kind, item, resource)
    table.insert(r.help, {kind = kind, itemId = item, resourceId = resource,
        eventId = r.event.id, semester = r.sem, turn = r.turn + 1, key = r.choiceKey})
end

local function use_item(r, id)
    local donor = r.shelf[id]
    if not donor then return end
    table.insert(r.links, {
        fromGeneration = donor.generation, fromStudentId = donor.studentId,
        itemId = id, eventId = r.event.id, semester = r.sem, turn = r.turn + 1
    })
    note(r, "used", id)
end

local function remember(r, c)
    local id = c.lesson
    if id and not r.learnedSet[id] then
        r.learnedSet[id] = true
        table.insert(r.learned, id)
        if r.missedSet[id] then
            r.missedSet[id] = nil
            for i, missed in ipairs(r.missed) do
                if missed == id then table.remove(r.missed, i) break end
            end
        end
    end
    id = c.lessonMiss
    if id and not r.learnedSet[id] and not r.missedSet[id] then
        r.missedSet[id] = true
        table.insert(r.missed, id)
    end
    local eventItem = r.event.req and r.event.req.heirloom
    local choiceItem = c.req and c.req.heirloom
    if eventItem then use_item(r, eventItem) end
    if choiceItem and choiceItem ~= eventItem then use_item(r, choiceItem) end
    if c.resource then note(r, "help", nil, c.resource) end
end

local function choose(r, option)
    local c = r.event.choices[option.index]
    r.choiceKey = option.key
    remember(r, c)
    r.failed = c.chance ~= nil and r.rng:next() >= c.chance.p
    local outcome = r.failed and c.chance.fail or c
    apply(r, outcome.effects or {})
    r.resultKey = outcome.resultKey or ("event." .. r.event.id .. ".choice." ..
        option.key .. (r.failed and ".fail.result" or ".result"))
    if not r.failed then
        for _, flag in ipairs(c.setFlags or {}) do r.flags[flag] = true end
        if c.gainItem and not r.owned[c.gainItem] then
            r.gainedId, r.owned[c.gainItem] = c.gainItem, true
            table.insert(r.inventory, c.gainItem)
            note(r, "gained", c.gainItem)
        end
        if c.schedule then
            table.insert(r.pending, {sem = r.sem + c.schedule.after, id = c.schedule.event})
        end
    end
    r.turn, r.phase = r.turn + 1, "result"
    check_end(r)
end

local phases = {focus = "focus", choose = "event", next = "result"}

function engine.step(r, action)
    local kind = type(action) == "table" and action.kind
    if phases[kind] ~= r.phase then return nil, {code = "BAD_PHASE", path = "action.kind"} end
    if kind == "next" then
        r.resultKey, r.failed, r.gainedId, r.choiceKey = nil, nil, nil, nil
        r.event, r.scheduled, r.options, r.changes = nil, nil, nil, {}
        if r.turn < 3 then
            draw(r)
        else
            r.sem, r.turn, r.drawn, r.phase = r.sem + 1, 0, {}, "focus"
            r.focusIndex, r.focusChanges = nil, {}
        end
    else
        local i = action.index
        local list = kind == "focus" and focuses or r.options
        if type(i) ~= "number" or not list[i] then
            return nil, {code = "BAD_INDEX", path = "action.index"}
        end
        if kind == "focus" then focus(r, i) else choose(r, list[i]) end
    end
    return r
end

function engine.reflections(r)
    local learned = {}
    for i = math.max(1, #r.learned - 1), #r.learned do table.insert(learned, r.learned[i]) end
    return {learned = learned, missed = {r.missed[#r.missed]}}
end

function engine.help(r)
    if r.phase ~= "ending" then return nil, {code = "BAD_PHASE", path = "phase"} end
    local rows = {}
    for i, scene in ipairs(r.help) do
        rows[i] = {}
        for key, value in pairs(scene) do rows[i][key] = value end
    end
    return rows
end

return engine
