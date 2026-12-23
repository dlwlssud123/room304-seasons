local archive = require("logic.archive")
local engine = require("logic.engine")
local rng = require("logic.rng")
local storage = require("app.storage")
local session = require("app.session")
local regions = require("logic.regions")

local catalog = {
    provinces = {"서울특별시", "부산광역시"},
    welfare = {regions = {{ctpv = "서울특별시", sggs = {"관악구"}}}},
    students = {{id = "student", start = {money = 2, mental = 4, grade = 5}}},
    characters = {}, lessons = {{id = "b"}, {id = "a"}, {id = "c"}},
    events = {{id = "clinic", arc = {char = "tariq", stage = 1}, choices = {
        {key = "give", gainItem = "memo", lesson = "a", effects = {money = -9},
            labelKey = "give.label", hintKey = "give.hint", resultKey = "give.result"},
        {effects = {money = -9}},
        {req = {heirloom = "memo"}, gainItem = "memo", effects = {money = -9}}
    }}}
}

local function finish(meta, choice)
    local r = engine.new(catalog, rng.new(1), meta.shelf)
    assert(engine.step(r, {kind = "focus", index = 1}))
    assert(engine.step(r, {kind = "choose", index = choice}))
    return r
end

local function fails(code, result, err)
    assert(result == nil and err.code == code and err.path, code)
end

local meta = archive.new(catalog)
local r = engine.new(catalog, rng.new(1), {})
fails("BAD_PHASE", archive.record(meta, r))
r = finish(meta, 1)
r.learned = {"a", "b", "c"}
assert(archive.collect(meta, r) and not archive.collect(meta, r))
fails("NOT_OWNED", archive.record(meta, r))
fails("NOT_OWNED", archive.record(meta, r, "x"))
assert(archive.record(meta, r, "memo"))
fails("ALREADY_RECORDED", archive.record(meta, r, "memo"))
assert(archive.record(meta, finish(meta, 2)))
assert(archive.record(meta, finish(meta, 3), "memo"))
assert(archive.record(meta, finish(meta, 1), "memo"))
assert(meta.nextGeneration == 5 and meta.shelf.memo.generation == 4)
local rows, total = archive.page(meta, "album", 1, 2)
assert(total == 4 and rows[1].generation == 4 and rows[2].links[1].fromGeneration == 1)
rows[2].links[1].fromGeneration = 4
assert(meta.album[3].links[1].fromGeneration == 1)
local ids, count = archive.page(meta, "book", 1, 2)
assert(count == 3 and table.concat(ids) == "ba")
assert(archive.page(meta, "book", 2, 2)[1] == "c")
assert(#archive.page(meta, "album", 3, 2) == 0)
fails("BAD_INDEX", archive.page(meta, "album", 0, 2))

-- In-memory sys boundary. No filesystem access and no successful save return value.
local original = sys
local files, writes, fault = {}, {}, nil
local header = "history_v1"
sys = {
    get_save_file = function(app, name) assert(app == "room304") return name end,
    load = function(path)
        if fault == "read" then error("unreadable") end
        return archive.copy(files[path] or {})
    end,
    serialize = function(data)
        if fault == "serialize" then error("serialization") end
        if fault == "oversized" or (data.album and #data.album > 32)
            or (fault == "part_size" and not data.album) then return string.rep("x", 393217) end
        return "serialized"
    end,
    save = function(path, data)
        if fault == path then error("write failure") end
        table.insert(writes, path)
        files[path] = archive.copy(data)
    end
}

local fresh, warning = storage.load()
assert(not warning and fresh.nextGeneration == 1)
assert(fresh.region == nil)
local s = session.new(catalog, fresh, 0)
local function dispatch(kind, index, id)
    local v, err = session.dispatch(s, {kind = kind, rev = s.rev, index = index, id = id})
    if not v then error(err.code .. " " .. err.path) end
    return v
end

assert(dispatch("start").screen == "student")
local state = s.rng.state
fails("STALE_REV", session.dispatch(s, {kind = "start", rev = 0}))
fails("BAD_PHASE", session.dispatch(s, {kind = "start", rev = s.rev}))
assert(s.rng.state == state and s.rev == 1)
assert(dispatch("enter").screen == "focus")
local event = dispatch("focus", 1)
assert(event.turn == 1 and #event.options == 2 and event.options[1].key == "give")
assert(not event.options[1].lesson and not event.options[1].effects and not event.options[1].chance)
assert(not next(event.learned) and not event.resultKey and not event.help)
event.stats.money, event.arc.stage, event.options[1].key = 0, 5, "other"
state = s.rng.state
local translated = dispatch("locale", nil, "en")
assert(translated.stats.money == 2 and translated.arc.stage == 1 and translated.options[1].key == "give")
assert(translated.locale == "en" and translated.eventId == event.eventId and s.rng.state == state)
assert(#writes == 1)
local ending = dispatch("choose", 1)
assert(ending.screen == "ending" and ending.resultKey == "give.result" and ending.gainedId == "memo")
assert(ending.help[1].kind == "gained" and ending.learned[1] == "a" and #writes == 2)
assert(files[header].learned.a and #files[header].album == 0)
local selection = {ctpv = "서울특별시", sgg = "관악구"}
local invalid = {ctpv = "부산광역시", sgg = "관악구"}
fails("BAD_REGION", session.dispatch(s, {kind = "region", region = invalid, rev = s.rev}))
local missing, localCount = regions.results(catalog.welfare, selection, {})
assert(#missing == 0 and localCount == 0)
catalog.welfare.categories = {health_medical = {{id = "health"}}}
local national, localOnly = regions.results(catalog.welfare, selection, {})
assert(localOnly == 0 and #national == 1 and national[1].scope == "national")
local located = assert(session.dispatch(s, {kind = "region", region = selection, rev = s.rev}))
assert(located.screen == "ending" and #fresh.album == 0 and #writes == 3)
selection.ctpv, located.region.sgg = "other", "other"
assert(fresh.region.sgg == "관악구" and fresh.region.ctpv == "서울특별시")
local restoredRegion = session.view(session.new(catalog, storage.load(), 1)).region
assert(restoredRegion.ctpv == "서울특별시" and restoredRegion.sgg == "관악구")
assert(dispatch("next").screen == "leave")
fault = header
local saved = dispatch("record", nil, "memo")
assert(saved.screen == "saved" and saved.warning.code == "SAVE_FAILED" and #fresh.album == 1)
fails("STALE_REV", session.dispatch(s, {kind = "record", rev = saved.rev - 1, id = "memo"}))
fault = nil
assert(not dispatch("retry").warning and #fresh.album == 1 and #writes == 4)
assert(storage.load().shelf.memo.generation == 1)
dispatch("start")
dispatch("enter")
assert(#dispatch("focus", 1).options == 3)
assert(dispatch("choose", 2).screen == "ending")
assert(session.view(s).region.sgg == "관악구")
local changed = {ctpv = "부산광역시", sgg = "_all"}
fault = header
assert(session.dispatch(s, {kind = "region", region = changed, rev = s.rev}).warning.code == "SAVE_FAILED")
assert(storage.load().region.ctpv == "서울특별시")
fault = nil
assert(not dispatch("retry").warning and storage.load().region.ctpv == "부산광역시")
assert(dispatch("next").screen == "saved" and #fresh.album == 2)
files[header].region = false
local repaired, problem = storage.load()
assert(not problem and repaired.region == nil and #repaired.album == 2)
fails("CONFIRM_REQUIRED", session.dispatch(s, {kind = "reset", rev = s.rev}))
assert(dispatch("reset", nil, "confirm").screen == "welcome")
assert(#s.meta.album == 0 and storage.load().nextGeneration == 1 and not storage.load().region)

local function blocked(code)
    local before = #writes
    local temp, err = storage.load()
    assert(err.code == code and storage.warning(temp) == err)
    assert(session.view(session.new(catalog, temp, 0)).warning.code == code)
    fails(code, storage.save(temp))
    assert(#writes == before)
end
fault = "read"
blocked("BAD_SAVE")
local unreadable = storage.load()
fault = nil
fails("SAVE_CONFLICT", storage.reset(true, "ko", unreadable))
files[header] = {version = 2}
blocked("UNSUPPORTED_VERSION")
fails("UNSUPPORTED_VERSION", storage.save(files[header]))
files[header] = {version = 1}
blocked("BAD_SAVE")
fails("BAD_SAVE", storage.save(files[header]))
files[header] = archive.copy(meta)
files[header].album[3].links[1].fromGeneration = 3
blocked("BAD_SAVE")
files[header] = archive.copy(meta)
files[header].album[2] = nil
blocked("BAD_SAVE")
fails("CONFIRM_REQUIRED", storage.reset(false))
assert(storage.reset(true))

-- Start a separate empty slot for the standalone archive used in the size tests.
files = {}
fault = "serialize"
fails("SERIALIZE_FAILED", storage.save(meta))
fault = "oversized"
fails("SAVE_TOO_LARGE", storage.save(meta))
fault = nil
meta.learned.retired = true
meta.region = changed
assert(storage.save(meta) and storage.load().learned.retired)
for i = 5, 65 do assert(archive.record(meta, finish(meta, 3), "memo")) end
fault = "part_size"
fails("SAVE_TOO_LARGE", storage.save(meta))
fault = header .. "_1"
fails("SAVE_FAILED", storage.save(meta))
assert(#storage.load().album == 4)
fault = header
fails("SAVE_FAILED", storage.save(meta))
assert(#storage.load().album == 4 and #files[header .. "_1"] == 32)
fault = nil
assert(storage.save(meta))
assert(#files[header].parts == 2 and #files[header].album == 1)
local restored, err = storage.load()
assert(not err and #restored.album == 65 and restored.album[65].links[1].fromGeneration == 64)
assert(restored.learned.retired and restored.shelf.memo.generation == 65)
assert(restored.region.ctpv == "부산광역시" and restored.region.sgg == "_all")
local before = #writes
assert(storage.save(restored) and #writes == before + 1)
files[header .. "_1"] = nil
blocked("BAD_SAVE")

-- Pre-revision v1, two readers and a reset. No stale writes, even to numbered parts.
files = {[header] = archive.new()}
local first, stale = storage.load(), storage.load()
assert(archive.record(first, finish(first, 1), "memo"))
assert(storage.save(first))
local written = #writes
stale.region = changed
fails("SAVE_CONFLICT", storage.save(stale))
fails("SAVE_CONFLICT", storage.reset(true, "en", stale))
for i = 1, 33 do assert(archive.record(stale, finish(stale, 1), "memo")) end
fails("SAVE_CONFLICT", storage.save(stale))
assert(#writes == written and not files[header .. "_1"] and #storage.load().album == 1)
local afterReset = assert(storage.reset(true, "en", first))
assert(afterReset.locale == "en" and storage.load().locale == "en")
fails("SAVE_CONFLICT", storage.save(first))
assert(#storage.load().album == 0)

-- A browser tab can still see the old filesystem header after another tab saves.
local oldHtml, marker = html5, ""
html5 = {run = function(code)
    if code:find("setItem",1,true) then marker = marker .. "x" end
    return marker
end}
local tab, other = storage.load(), storage.load()
local cached = archive.copy(files)
assert(storage.save(tab))
files = cached
fails("SAVE_CONFLICT", storage.save(other))
html5 = oldHtml

local function check_ending(key, sem, causes, friend, valid)
    files[header] = archive.copy(first)
    local e = files[header].album[1]
    e.endingKey, e.semester, e.causes, e.friendId = "ui.ending." .. key, sem, causes, friend
    if valid then
        local loaded, err = storage.load()
        assert(not err and loaded.album[1].endingKey == e.endingKey)
    else
        blocked("BAD_SAVE")
    end
end
check_ending("money", 1, {}, nil, false)
check_ending("graduate", 7, {}, nil, false)
check_ending("unknown", 8, {}, nil, false)
check_ending("friend", 8, {}, nil, false)
check_ending("graduate_money", 8, {}, "tariq", false)
check_ending("mental", 8, {"money","mental"}, nil, false)
check_ending("money", 1, {"money","money"}, nil, false)
check_ending("money", 8, {"money","mental"}, nil, true)
check_ending("friend", 8, {}, "retired", true)
for _, key in ipairs({"graduate", "graduate_money", "graduate_grade"}) do
    check_ending(key, 8, {}, nil, true)
end
sys = original

package.preload["generated.ko"] = function()
    return {greeting = "{name} {count}", ["ui.unknown"] = "unknown"}
end
package.preload["generated.en"] = function() return {thanks = "Thanks, {name}"} end
local i18n = require("app.i18n")
assert(i18n.t("en", "thanks", {name = "50%"}) == "Thanks, 50%")
assert(i18n.t("en", "greeting", {name = "A", count = 0}) == "A 0")
assert(i18n.t("ko", "item.retired.name") == "unknown")
print("Archive, storage, session and i18n OK")
