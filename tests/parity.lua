local engine = require("logic.engine")
local rng = require("logic.rng")
local archive = require("logic.archive")
local lines = io.lines(arg[1])

local function decode(line)
    return assert(load("return " .. line, "fixture", "t", {}))()
end

local fixture = decode(lines())
local catalog = fixture.catalog
local labels = fixture.stats
for _, c in ipairs(catalog.characters) do labels[c.id] = c.name end

local function compare(expected, actual, path)
    if expected == actual then return end
    if type(expected) ~= "table" or type(actual) ~= "table" then
        error(path .. " JS=" .. tostring(expected) .. " Lua=" .. tostring(actual), 0)
    end
    for k, v in pairs(expected) do compare(v, actual[k], path .. "." .. k) end
    for k, v in pairs(actual) do
        if expected[k] == nil then compare(nil, v, path .. "." .. k) end
    end
end

local function snapshot(r, action)
    local changes, options = {}, nil
    if action and action.kind ~= "next" then
        for i, change in ipairs(r.changes) do
            changes[i] = {label = labels[change.id], delta = change.delta}
        end
    end
    if r.phase == "event" then
        options = {}
        for i, opt in ipairs(r.options) do
            options[i] = {key = opt.key, trait = opt.trait, heirloom = opt.heirloom}
        end
    end
    return {
        state = r.rng.state, phase = r.phase, sem = r.sem, turn = r.turn, studentId = r.studentId,
        stats = r.stats, bond = r.bond, changes = changes, flags = r.flags, inventory = r.inventory,
        pending = r.pending, fillers = r.fillers, learned = r.learned, missed = r.missed,
        seen = r.seen, drawn = r.drawn,
        causes = r.causes, links = r.links, eventId = r.event and r.event.id,
        scheduled = r.scheduled, arc = r.event and r.event.arc, options = options,
        choiceKey = r.choiceKey, failed = r.failed, gainedId = r.gainedId, resultKey = r.resultKey,
        endingKey = r.endingKey, friendId = r.friendId,
        reflections = r.phase == "ending" and engine.reflections(r) or nil
    }
end

local counts = {clinic = 0, empty = 0, carry = 0}
local steps, links = 0, 0
local meta, mode
for line in lines do
    local case = decode(line)
    if case.mode ~= mode or case.mode == "empty" then meta = archive.new(catalog) end
    mode = case.mode
    local context = mode .. " seed=" .. case.seed .. " generation=" .. case.number
    local r = assert(engine.new(catalog, rng.new(case.seed), meta.shelf))
    for i, step in ipairs(case.steps) do
        local at = context .. " step=" .. i
        local action = step.action
        if action then
            if action.kind == "choose" then
                for index, opt in ipairs(r.options) do
                    if opt.key == action.key then action.index = index break end
                end
                assert(action.index, at .. " missing key=" .. action.key)
            end
            local result, err = engine.step(r, action)
            if not result then error(at .. " " .. err.code) end
        end
        compare(step.expected, snapshot(r, action), at)
        if mode ~= "clinic" then steps = steps + 1 end
    end
    archive.collect(meta, r)
    local entry, err = archive.record(meta, r, case.entry.itemId)
    if not entry then error(context .. " " .. err.code) end
    compare(case.entry, entry, context .. ".entry")
    compare(case.shelf, meta.shelf, context .. ".shelf")
    compare(case.book, meta.learned, context .. ".book")
    compare(case.number + 1, meta.nextGeneration, context .. ".nextGeneration")
    if mode == "clinic" and case.number == 2 then
        local rows = archive.page(meta, "album", 1, 2)
        assert(rows[2].studentId == "doyoon" and rows[1].studentId == "chaewoon")
        compare({fromGeneration = 1, fromStudentId = "doyoon", itemId = "clinic_memo",
            eventId = "ev_heirloom_tariq_clinic", semester = 2, turn = 1}, rows[1].links[1], "clinic")
    elseif mode == "carry" then
        links = links + #entry.links
    end
    counts[mode] = counts[mode] + 1
end
compare({clinic = 2, empty = 1000, carry = 1000}, counts, "counts")
print(("Parity OK: clinic=2 empty=1000 carry=1000 snapshots=%d carry links=%d"):format(steps, links))
