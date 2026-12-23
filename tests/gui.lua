-- Headless GUI contract test. Widths use the subset font's hmtx, without runtime kerning.
package.path = "game/?.lua;" .. package.path
local catalog = require("generated.catalog")
local cards = require("gui.cards")
local layout = require("gui.layout")
local archive = require("logic.archive")
local regions = require("logic.regions")
local advance, em = dofile("build/export/metrics.lua")
local pen, penEm = dofile("build/export/pen_metrics.lua")
local function measure(text, size, font)
    local advance, em = advance, em
    if font == "pen" then advance, em = pen, penEm end
    local width = 0
    for _, cp in utf8.codes(text) do
        width = width + assert(advance[cp], "missing glyph " .. cp)
    end
    return width * size / em
end
for _, text in ipairs({"가나다라마바사아자차카타파하", string.rep("English", 80), "가 A\n나 B"}) do
    local lines = layout.wrap(text, 58, function(s) return measure(s, 20) end)
    for _, line in ipairs(lines) do assert(utf8.len(line) and measure(line, 20) <= 58) end
    assert(table.concat(lines):gsub("%s+", "") == text:gsub("%s+", ""))
end

local function check_layout(blocks)
    local pages = layout.pages(blocks, 664, 460, measure)
    local count = 0
    for _, page in ipairs(pages) do
        local bottom = 0
        for _, block in ipairs(page) do
            assert(block.y >= bottom and block.y + block.h <= 460)
            bottom = block.y + block.h
            if block.action then count = count + 1 end
            for _, line in ipairs(block.lines) do
                assert(measure(line.text, line.size, line.font) <= (block.action and 628 or 664))
            end
        end
    end
    return count, #pages
end

local engine, rng = require("logic.engine"), require("logic.rng")
local maxPages, four, tagged = 0, 0, 0
local function check_event(e, opts)
    assert(#opts >= 2 and #opts <= 4)
    if #opts == 4 then four = four + 1 end
    local event = {locale = "ko", screen = "event", eventId = e.id, turn = 1, arc = e.arc,
        focusChanges = {{kind = "stat", id = "money", delta = 1}}, options = opts}
    event.scheduled = true
    event.focusChanges[2] = {kind = "stat", id = "mental", delta = -1}
    event.focusChanges[3] = {kind = "bond", id = "jungsoon", delta = 1}
    local card = cards.build(event, {})
    local sheet, pages = layout.story(card, measure)
    assert(sheet.h <= 259 and #pages <= 2, e.id.." pages="..#pages.." sheet="..sheet.h)
    local count = 0
    for _, page in ipairs(pages) do
        assert(page.h-11 <= (#pages == 1 and 327 or 281))
        for _, note in ipairs(page) do
            count = count + 1
            assert(note.action.index == count and note.action.kind == "choose")
            if opts[count].trait then
                tagged = tagged + 1
                assert(note.trait and note.trait ~= "이전 기록" and measure(note.trait,22,"pen") <= 190)
                assert(note[1].y - note[1].size/2 >= 30)
            else
                assert(not note.trait)
            end
            local hint = false
            for _, line in ipairs(note) do
                assert(line.y + line.size/2 <= note.h and measure(line.text,line.size,line.font) <= 350)
                assert(line.font == (line.style == "option" and "pen" or "ui"))
                hint = hint or line.style == "hint"
            end
            assert(hint or not opts[count].hintKey)
        end
    end
    assert(count == #opts)
    maxPages = math.max(maxPages, #pages)
end
-- Exercise each possible guest and both shelf states, ignoring event-level draw gates.
local fullShelf = {}
for _,item in ipairs(catalog.items) do fullShelf[item.id] = {generation=1,studentId="seoyeon"} end
for _,e in ipairs(catalog.events) do
    local tested = {}
    for _,student in ipairs(catalog.students) do
        for _,shelf in ipairs({{},fullShelf}) do
            local run = assert(engine.new({students={student},characters=catalog.characters,
                events={{id=e.id,choices=e.choices}}},rng.new(304),shelf))
            run.flags.tariq_equal = true
            assert(engine.step(run,{kind="focus", index=1}))
            assert(run.event.id == e.id)
            local keys = {}
            for _,opt in ipairs(run.options) do keys[#keys+1] = tostring(opt.key) end
            local signature = table.concat(keys, "/")
            if not tested[signature] then
                check_event(e, run.options)
                tested[signature] = true
            end
        end
    end
end
assert(four > 0 and tagged >= 51)
print(("Choice layouts: %d tagged, %d four-option variants"):format(tagged,four))
local data = catalog.welfare
local sample = {help = {{itemId = "clinic_memo", kind = "used"}}, causes = {"money"}}
catalog.welfare = nil
assert(#cards.matches(sample) == 0)
catalog.welfare = {categories = {health_medical = {{id = "one"}}, emergency_finance = {{id = "two"}}}}
local matches = cards.matches(sample)
assert(#matches == 2 and matches[1].id == "one" and matches[2].id == "two")
catalog.welfare = data

local function offer(id, category)
    return {id = id, category = category, title = id, source = "API", link = "https://example.com/" .. id}
end
local localData = {
    fetchedAt = "2026-12-23", sources = {{attribution = "API"}},
    regions = {{ctpv = "서울특별시", sggs = {"A", "B", "C", "D", "E"}}},
    ["local"] = {["서울특별시"] = {
        E = {offer("food", "food_daily"), offer("clinic", "health_medical")},
        A = {offer("other", "health_medical")},
        _all = {offer("common", "health_medical"), offer("clinic", "health_medical")}
    }},
    categories = {health_medical = {offer("national", "health_medical")},
        food_daily = {offer("old", "food_daily")}}
}
localData.categories.food_daily[1].localOnly = true
local selected = {ctpv = "서울특별시", sgg = "E"}
local results, municipal = regions.results(localData, selected, {"health_medical"})
assert(#results == 4 and municipal == 3)
assert(results[1].item.id == "clinic" and results[2].item.id == "common")
assert(results[3].item.id == "national" and results[4].item.id == "food")
assert(#regions.results(nil, selected, {}) == 0)
local noLocal, n = regions.results(localData, {ctpv = "부산광역시", sgg = "_all"}, {})
assert(n == 0 and #noLocal == 1 and noLocal[1].scope == "national")
assert(#catalog.provinces == 17)
local visited, serviceCount = 0, 0
if data and data.regions then
    local covered = {}
    local function check_results(selection)
        local view = {locale = "ko", region = selection, help = sample.help, causes = sample.causes}
        local all, n = regions.results(data, selection, {"health_medical", "emergency_finance"})
        for _, result in ipairs(all) do covered[result.item.id] = true end
        local ids = {}
        for page = 1, math.max(1, math.ceil(#all / 3)) do
            local card = cards.build(view, {}, {kind = "nearby", index = page})
            check_layout(card.blocks)
            for _, block in ipairs(card.blocks) do
                if block.action and block.action.kind == "service" then
                    table.insert(ids, block.action.item.id)
                end
            end
        end
        assert(#ids == #all)
        for i, result in ipairs(all) do assert(ids[i] == result.item.id) end
        visited = visited + 1
        return n
    end
    for _, province in ipairs(catalog.provinces) do
        local alias = data.areas and data.areas[province]
        local group = data["local"][alias and alias.ctpv or province] or {}
        for _, district in ipairs(regions.districts(catalog, province)) do
            local selection = {ctpv = province, sgg = district}
            assert(regions.valid(catalog, selection))
            local count = check_results(selection)
            if #(group[district] or {}) > 0 then assert(count > 0) end
        end
        check_results({ctpv = province, sgg = "_all"})
    end
    for _, region in ipairs(data.regions) do
        local group = data["local"][region.ctpv] or {}
        for _, list in pairs(group) do
            for _, row in ipairs(list) do
                assert(covered[row.id], row.id)
                local card = cards.build({locale = "ko"}, {}, {kind = "service", item = row})
                assert(check_layout(card.blocks) == 2)
                local link, provenance
                for _, block in ipairs(card.blocks) do
                    if block.action and block.action.kind == "url" then link = block.action.id end
                    if block.text:find(data.fetchedAt, 1, true) then provenance = true end
                end
                assert(link and link:match("^https://") and provenance)
                serviceCount = serviceCount + 1
            end
        end
    end
end
print(("Region coverage: %d selections, %d local service cards"):format(visited, serviceCount))

-- Test the actual gui_script callbacks against the narrow drawing/input boundary.
local function vec(x, y, z) return {x = x, y = y, z = z} end
vmath = {vector3 = vec, vector4 = vec, quat_rotation_z = function(a) return a end}
hash = function(s) return s end
msg = {post = function(_, action) assert(action == "acquire_input_focus") end}
local saved, opened
sys = {
    get_save_file = function(_, name) return name end,
    save = function(_, value) saved = archive.copy(value) end,
    serialize = function() return "ok" end,
    load = function() return archive.copy(saved or {}) end,
    open_url = function(url) assert(url:match("^https://")) opened = url return true end
}
resource = {get_text_metrics = function(font, text) return {width = measure(text, 32, font)} end}
local function noop() end
local function node() return {} end
local atlas = assert(io.open("game/assets/room.atlas"))
local sprites = {}
for name in atlas:read("*a"):gmatch("/assets/art/([%w_]+)%.png") do
    assert(io.open("game/assets/art/" .. name .. ".png", "rb")):close()
    sprites[name] = true
end
atlas:close()
for _, person in ipairs(catalog.characters) do assert(sprites["person_" .. person.id]) end
for _, item in ipairs(catalog.items) do assert(sprites["item_" .. item.id]) end
gui = {
    SIZE_MODE_MANUAL = 1,
    set_size_mode = function(n, mode) n.mode = mode end,
    set_texture = function(_, name) assert(name=="room") end,
    play_flipbook = function(_, name) assert(sprites[name], name) end,
    set_rotation = function(n,a) n.angle = a end,
    new_box_node = node, new_text_node = node, set_font = noop, set_pivot = noop, move_above = noop,
    set_enabled = noop, set_color = noop, set_scale = noop, set_text = noop,
    get_font_resource = function(name) return name end,
    set_size = function(n, size) assert(n.mode == gui.SIZE_MODE_MANUAL) n.size = size end,
    set_position = function(n, pos)
        assert(pos.x >= 0 and pos.x <= 1280 and pos.y >= 0 and pos.y <= 720)
        n.pos = pos
    end,
    pick_node = function(n, x, y)
        local dx, dy = x - n.pos.x, y - n.pos.y
        local c, t = math.cos(n.angle), math.sin(n.angle)
        return math.abs(dx*c + dy*t) <= n.size.x / 2 and math.abs(dy*c - dx*t) <= n.size.y / 2
    end
}
dofile("game/gui/room.gui_script")
local s = {}
local now = os.time
os.time = function() return 3428989595 end
init(s)
os.time = now
local function find(kind, id)
    for _, target in ipairs(s.targets) do
        if target.action.kind == kind and (not id or id == target.action.id) then return target end
    end
end
local function sprite_count(name)
    local count = 0
    for _,d in ipairs(s.nodes) do
        if d.sprite==name then count=count+1 end
    end
    return count
end
local motions = {}
local function settle()
    for _=1,2 do
        local m = s.motion
        if not m then return end
        motions[m.kind] = true
        if m.kind == "open" then
            assert(sprite_count("spill")==1 and sprite_count("person_"..s.visitor)==1)
            update(s,.5)
            for _,d in ipairs(s.nodes) do
                if d.sprite=="door" then assert(d.node.pos.x>1100 and d.node.pos.x<1172) end
            end
        end
        if m.target then
            local rev = s.v.rev
            on_input(s, "option2", {pressed = true})
            update(s,.11)
            assert(s.v.rev == rev and s.motion == m and m.target.node.pos.y > 720-m.y)
        end
        update(s,2)
    end
    assert(not s.motion)
end
local function press(target)
    assert(target, s.v.screen .. " missing button")
    local p = target.node.pos
    on_input(s, "click", {pressed = true, x = p.x, y = p.y})
    on_input(s, "click", {released = true, x = p.x, y = p.y})
    settle()
end
local function key(id) on_input(s, id, {pressed = true}) settle() end
local start = find("start").node.pos
on_input(s, "click", {pressed = true, x = start.x, y = start.y})
on_input(s, "click", {released = true, x = 0, y = 0})
assert(s.v.rev == 0)
press(find("popup", "album"))
assert(not find("start") and s.popup.kind == "album")
key("escape")
press(find("popup", "reset"))
assert(find("reset"))
press(find("close"))
assert(s.v.rev == 0)
local screens, support = {}, false
local function last_page()
    while s.forward and s.forward.action.kind == "page" do key("next") end
end
local regionChecks = 0
local function check_picker()
    regionChecks = regionChecks + 1
    local page, generation, state = s.page, s.v.generation, s.session.rng.state
    catalog.welfare = localData
    if regionChecks == 1 then
        opened = nil
        key("option1")
        assert(s.popup.kind == "provinces" and sprite_count("cork")==1)
        key("next")
        assert(s.popup.index == 2)
        key("prev")
        key("option1")
        assert(s.popup.kind == "districts" and s.popup.id == "서울특별시")
        key("next")
        key("option1")
        assert(s.popup.kind == "nearby" and s.v.region.sgg == "E" and not opened)
        assert(saved.region.ctpv == "서울특별시" and saved.region.sgg == "E")
        key("option5")
        assert(s.popup.localOnly and not s.forward)
        for i = 1, 3 do assert(s.keys[i].action.item.id ~= "national") end
        key("option5")
        assert(not s.popup.localOnly)
        key("next")
        assert(s.popup.index == 2)
        key("option1")
        assert(s.popup.kind == "service")
        local expected = s.popup.item.link
        key("option1")
        assert(opened == expected)
        key("escape")
        assert(s.popup.kind == "nearby" and s.popup.index == 2)
        key("option6")
        press(find("province", "부산광역시"))
        press(find("region"))
        assert(saved.region.sgg == "_all" and saved.region.ctpv == "부산광역시")
        local empty = cards.build(s.v, saved, s.popup)
        assert(empty.blocks[3].text == "이 지역 자료가 아직 없어요")
        key("option4")
        assert(opened:match("^https://www%.bokjiro%.go%.kr/") and not opened:find("?", 1, true))
    else
        press(find("popup", "nearby"))
        assert(s.popup.kind == "nearby" and s.v.region.ctpv == "부산광역시")
    end
    key("escape")
    assert(not s.popup and s.page == page and s.v.generation == generation and s.session.rng.state == state)
    catalog.welfare = data
end
local function play()
    for _ = 1, 100 do
        local screen = s.v.screen
        screens[screen] = true
        if screen == "saved" then return end
        if screen == "event" or screen == "focus" then
            assert(sprite_count("bill")==s.v.stats.money and sprite_count("leaf")==s.v.stats.mental)
            assert(sprite_count("pages")==s.v.stats.grade)
            assert(sprite_count("sticky")+sprite_count("notebook") > 0)
            if s.forward and s.keys[1] then
                key("next")
                assert(not s.keys[1] and s.back)
                key("prev")
            end
            while not s.keys[1] and s.forward do key("next") end
            assert(s.keys[1])
            key("option1")
        elseif screen == "leave" then
            press(find("record"))
        else
            if screen == "ending" then
                assert(not find("popup", "room"))
                repeat
                    if regionChecks < 2 and (find("popup", "provinces") or find("popup", "nearby")) then
                        check_picker()
                    end
                    if find("popup", "support") then
                        local rev, page = s.v.rev, s.page
                        press(find("popup", "support"))
                        last_page()
                        if find("url") then press(find("url")) assert(opened) end
                        key("escape")
                        assert(s.v.rev == rev and s.page == page)
                        support = true
                    end
                    if not s.forward then break end
                    key("next")
                until false
            end
            last_page()
            assert(s.enter, screen)
            key("enter")
        end
    end
    error("unfinished run")
end
for _ = 1, 12 do
    key("enter")
    play()
end
assert(saved.nextGeneration == 13 and screens.leave and screens.result and screens.ending)
assert(regionChecks == 2)
if data and data.categories.health_medical and #data.categories.health_medical > 0 then assert(support) end
press(find("popup", "album"))
last_page()
assert(s.forward)
key("next")
assert(s.popup.index == 2 and sprite_count("seal")==1)
key("escape")
for _, kind in ipairs({"book", "room"}) do
    press(find("popup", kind))
    assert(s.popup.kind == kind)
    key("escape")
end
assert(motions.open and motions.gift and motions.note1)
press(find("popup", "bond"))
key("escape")
press(find("popup", "inventory"))
if s.keys[1] then
    key("option1")
    assert(s.popup.kind == "bag")
    key("escape")
    assert(s.popup.kind == "inventory")
end
key("escape")
local total = #s.pool.text + #s.pool.box + #s.pool.art
-- Force a real four-option scene and select its second-page note by key and by pointer.
local students, events = catalog.students, catalog.events
for _,e in ipairs(events) do
    if e.id == "ev_tariq_fever" then catalog.events = {e} end
end
catalog.students = {students[1]}
for _,mouse in ipairs({false,true}) do
    key("enter")
    key("enter")
    key("option1")
    assert(s.v.screen=="event" and s.v.options[4].trait=="night_owl" and not s.keys[4])
    local rev, expected = s.v.rev, s.v.options[4].key
    key("option4")
    assert(s.v.rev==rev)
    key("next")
    assert(sprite_count("notebook")==1 and s.keys[4] and not s.keys[1])
    if mouse then press(s.keys[4]) else key("option4") end
    assert(s.session.run.choiceKey==expected and s.v.rev==rev+1)
    if not mouse then init(s) end
end
catalog.students, catalog.events = students, events
assert(total < 512)
print(("GUI contracts OK: %d events, max %d pages, 12 runs, %d pooled nodes, welfare=%s")
    :format(#catalog.events, maxPages, total, tostring(support)))
