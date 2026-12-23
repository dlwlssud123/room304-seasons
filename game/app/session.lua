local rng = require("logic.rng")
local engine = require("logic.engine")
local archive = require("logic.archive")
local storage = require("app.storage")
local regions = require("logic.regions")
local session = {}

function session.new(catalog, meta, seed)
    local random, err = rng.new(seed)
    if not random then return nil, err end
    return {
        catalog = catalog, meta = archive.bind(meta, catalog), rng = random,
        rev = 0, screen = "welcome", warning = storage.warning(meta)
    }
end

function session.view(s)
    local r, meta = s.run, s.meta
    local v = {
        rev = s.rev, screen = s.screen, locale = meta.locale,
        shelf = meta.shelf, warning = s.warning, options = {}, learned = {}, missed = {},
        inventory = {}, stats = {}, bond = {}, focusChanges = {}, changes = {}, causes = {},
        generation = meta.nextGeneration, region = meta.region
    }
    if r then
        v.sem, v.turn, v.studentId = r.sem, r.turn, r.studentId
        v.stats, v.bond, v.inventory = r.stats, r.bond, r.inventory
        v.focusIndex, v.focusChanges = r.focusIndex, r.focusChanges
        if r.event then
            v.eventId, v.arc, v.scheduled = r.event.id, r.event.arc, r.scheduled
        end
        if s.screen == "event" then
            v.turn = r.turn + 1
            for i, opt in ipairs(r.options) do
                v.options[i] = {key = opt.key, labelKey = opt.labelKey,
                    hintKey = opt.hintKey, heirloom = opt.heirloom, trait = opt.trait}
            end
        elseif s.screen == "result" or r.phase == "ending" and s.screen ~= "student" then
            v.resultKey, v.changes, v.gainedId = r.resultKey, r.changes, r.gainedId
        end
        if s.screen == "ending" or s.screen == "leave" or s.screen == "saved" then
            local reflection = engine.reflections(r)
            v.learned, v.missed = reflection.learned, reflection.missed
            v.endingKey, v.friendId, v.causes = r.endingKey, r.friendId, r.causes
            v.links, v.help = r.links, engine.help(r)
            if r.recorded then
                v.generation, v.itemId = r.recorded, meta.album[r.recorded].itemId
            end
        end
    end
    return archive.copy(v)
end

local function save(s)
    local _, err = storage.save(s.meta)
    s.warning = err
end

local function show_phase(s)
    s.screen = s.run.phase
    if s.screen == "ending" then
        archive.collect(s.meta, s.run)
        save(s)
    end
end

function session.dispatch(s, cmd)
    if type(cmd) ~= "table" or cmd.rev ~= s.rev then
        return nil, {code = "STALE_REV", path = "rev"}
    end
    local kind, screen = cmd.kind, s.screen
    if kind == "locale" then
        if cmd.id ~= "ko" and cmd.id ~= "en" then return nil, {code = "BAD_LOCALE", path = "id"} end
        s.meta.locale = cmd.id
        save(s)
    elseif kind == "region" and screen == "ending" then
        if not regions.valid(s.catalog, cmd.region) then return nil, {code = "BAD_REGION", path = "region"} end
        s.meta.region = {ctpv = cmd.region.ctpv, sgg = cmd.region.sgg}
        save(s)
    elseif kind == "retry" then
        save(s)
    elseif kind == "reset" and (screen == "welcome" or screen == "saved") then
        local fresh, err = storage.reset(cmd.id == "confirm", s.meta.locale, s.meta)
        if not fresh then
            if err.code == "SAVE_CONFLICT" then s.warning = err end
            return nil, err
        end
        s.meta, s.screen, s.run, s.warning = archive.bind(fresh, s.catalog), "welcome", nil, nil
    elseif kind == "start" and (screen == "welcome" or screen == "saved") then
        local run, err = engine.new(s.catalog, s.rng, s.meta.shelf)
        if not run then return nil, err end
        s.run, s.screen = run, "student"
    elseif kind == "enter" and screen == "student" then
        show_phase(s)
    elseif screen == "focus" or screen == "event" or screen == "result" then
        local run, err = engine.step(s.run, cmd)
        if not run then return nil, err end
        show_phase(s)
    elseif kind == "next" and screen == "ending" and #s.run.inventory > 0 then
        s.screen = "leave"
    elseif (kind == "record" and screen == "leave")
        or (kind == "next" and screen == "ending" and #s.run.inventory == 0) then
        local entry, err = archive.record(s.meta, s.run, cmd.id)
        if not entry then return nil, err end
        s.screen = "saved"
        save(s)
    else
        return nil, {code = "BAD_PHASE", path = "kind"}
    end
    s.rev = s.rev + 1
    return session.view(s)
end

return session
