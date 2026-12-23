local catalog = require("generated.catalog")
local archive = require("logic.archive")
local i18n = require("app.i18n")
local regions = require("logic.regions")
local cards = {}
local events, items = {}, {}
for _, e in ipairs(catalog.events) do events[e.id] = e end
for _, item in ipairs(catalog.items) do items[item.id] = item end

local function signed(n)
    return n > 0 and "+" .. n or tostring(n)
end

local cause_category = {money = "emergency_finance", mental = "mental_crisis", grade = "academic_scholarship"}
local search_url = "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52005M.do"
local welfare_en_note = "Korean public welfare programs (official info in Korean)"
local province_en = {
    ["서울특별시"] = "Seoul", ["부산광역시"] = "Busan", ["대구광역시"] = "Daegu",
    ["인천광역시"] = "Incheon", ["광주광역시"] = "Gwangju", ["대전광역시"] = "Daejeon",
    ["울산광역시"] = "Ulsan", ["세종특별자치시"] = "Sejong", ["경기도"] = "Gyeonggi",
    ["강원특별자치도"] = "Gangwon", ["충청북도"] = "Chungbuk", ["충청남도"] = "Chungnam",
    ["전북특별자치도"] = "Jeonbuk", ["전라남도"] = "Jeonnam", ["경상북도"] = "Gyeongbuk",
    ["경상남도"] = "Gyeongnam", ["제주특별자치도"] = "Jeju",
    ["전남광주통합특별시"] = "Jeonnam-Gwangju"
}

local function priorities(v)
    local result = {}
    for _, scene in ipairs(v.help or {}) do
        local item = items[scene.itemId]
        local cat = scene.resourceId or (item and item.resource)
        if cat then table.insert(result, cat) end
    end
    for _, cause in ipairs(v.causes) do table.insert(result, cause_category[cause]) end
    return result
end

function cards.matches(v)
    local data = catalog.welfare
    local rows, used = {}, {}
    if not data then return rows end
    local function match(category)
        local list = data.categories[category]
        if not list or used[category] or #rows >= 2 then return end
        for _, row in ipairs(list) do
            if not used[row.id] and not row.localOnly then
                used[category], used[row.id] = true, true
                table.insert(rows, row)
                return
            end
        end
    end
    for _, category in ipairs(priorities(v)) do match(category) end
    return rows
end

function cards.build(v, meta, popup)
    local function t(key, args) return i18n.t(v.locale, key, args) end
    local function ui(key, args) return t("ui." .. key, args) end
    local function item(id) return t("item." .. id .. ".name") end
    local function person(id, generation)
        return ui("generation", {n = generation}) .. " " .. t("student." .. id .. ".name")
    end
    local function ending(e)
        return t(e.endingKey, {name = e.friendId and t("character." .. e.friendId .. ".name")})
    end
    local blocks = {}
    local card = {blocks = blocks}
    local function add(text, style, action, hint, trait)
        if text and text ~= "" then
            table.insert(blocks, {text = text, style = style or "body", action = action, hint = hint, trait = trait})
        end
    end
    local function primary(label, kind)
        card.primary = {label = ui(label), kind = kind}
    end
    local function changes(list)
        local parts = {}
        for _, change in ipairs(list) do
            local label = change.kind == "stat" and ui(change.id) or t("character." .. change.id .. ".name")
            table.insert(parts, label .. " " .. signed(change.delta))
        end
        add(table.concat(parts, "   /   "), "tag")
    end
    local function result()
        if v.resultKey then add(t(v.resultKey)) end
        changes(v.changes)
        if v.gainedId then
            add(ui("gained") .. "   " .. item(v.gainedId), "tag")
            add(t("item." .. v.gainedId .. ".desc"), "note")
        end
    end
    local function lesson(id)
        add(t("lesson." .. id .. ".title"), "tag")
        add(t("lesson." .. id .. ".text"))
    end
    local function lineage(links, name)
        if #links > 0 then add(ui("links"), "tag") end
        for _, link in ipairs(links) do
            add(person(link.fromStudentId, link.fromGeneration) .. " · " .. item(link.itemId)
                .. "  >  " .. name .. " · " .. ui("sem", {n = link.semester})
                .. " · " .. t("event." .. link.eventId .. ".title"), "note")
        end
    end

    local function province_label(name)
        local ko_label = regions.label(catalog.welfare, name)
        local en_name = v.locale == "en" and province_en[name]
        return en_name and (en_name .. " " .. ko_label) or ko_label
    end
    local function location()
        if not regions.valid(catalog, v.region) then return nil end
        return province_label(v.region.ctpv) .. " " ..
            (v.region.sgg == "_all" and ui("common") or v.region.sgg)
    end
    local function service(row)
        local data = catalog.welfare
        if data.sample then add(ui("sample"), "tag") end
        add(row.title, "tag")
        add(row.summary)
        add(row.target, "note")
        add(row.howToApply, "note")
        add(row.period, "note")
        add(row.dept, "note")
        add(ui("source") .. " · " .. (row.source or "") .. " · " .. data.fetchedAt, "note")
        for _, source in ipairs(data.sources) do add(source.attribution, "note") end
        local url = row.link and row.link ~= "" and row.link or search_url
        add("1.  " .. ui(url == search_url and "bokjiro" or "link"), "link", {kind = "url", id = url, index = 1})
    end
    local function list_page(list, size, draw)
        card.count = math.ceil(#list / size)
        local offset = (popup.index - 1) * size
        for i = 1, math.min(size, #list - offset) do draw(list[offset + i], i) end
    end

    if popup then
        local kind = popup.kind
        local ko = v.locale == "ko"
        if kind == "menu" then
            add(ui("menu"), "title")
            add(ui("keyboard"), "note")
            local n = 0
            if catalog.english or i18n.english then
                n = n + 1
                add(n .. ".  " .. ui("language"), "option",
                    {kind = "locale", id = ko and "en" or "ko", index = n})
            end
            n = n + 1
            add(n .. ".  " .. ui("ledger") .. " (" .. #meta.album .. ")", "option",
                {kind = "popup", id = "album", index = n})
            n = n + 1
            add(n .. ".  " .. ui("book"), "option", {kind = "popup", id = "book", index = n})
            if v.studentId and v.screen ~= "welcome" and v.screen ~= "saved" then
                n = n + 1
                add(n .. ".  " .. ui("bond"), "option", {kind = "popup", id = "bond", index = n})
                n = n + 1
                add(n .. ".  " .. ui("inventory") .. " (" .. #v.inventory .. ")", "option",
                    {kind = "popup", id = "inventory", index = n})
            else
                n = n + 1
                add(n .. ".  " .. ui("reset"), "option", {kind = "popup", id = "reset", index = n})
            end
            return card
        end
        add(ui(kind == "album" and "ledger" or kind), "title")
        if kind == "album" or kind == "book" then
            local rows, total = archive.page(meta, kind, popup.index, 1)
            card.count = total
            local e = rows[1]
            if kind == "book" then
                local n = 0
                for _, l in ipairs(catalog.lessons) do if not meta.learned[l.id] then n = n + 1 end end
                add(ui("unread", {n = n}), "note")
                if e then lesson(e) end
            elseif e then
                card.stamp = ui(#e.causes > 0 and "dropStamp" or "passStamp")
                local name = person(e.studentId, e.generation)
                add(name .. "   " .. ui("sem", {n = e.semester}), "tag")
                add(t("student." .. e.studentId .. ".profile"), "note")
                add(ending(e))
                add(e.itemId and ui("donated") .. "   " .. item(e.itemId) or ui("noItem"), "tag")
                lineage(e.links, name)
            else add(ui("none")) end
        elseif kind == "inventory" then
            if #v.inventory == 0 then add(ui("none")) end
            list_page(v.inventory, 6, function(id, i)
                add(i .. ".  " .. item(id), "option", {kind = "inspect", id = id, index = i})
            end)
        elseif kind == "bond" then
            for _, c in ipairs(catalog.characters) do
                add(t("character." .. c.id .. ".name") .. "    " .. signed(v.bond[c.id] or 0), "tag")
                add(t("character." .. c.id .. ".desc"), "note")
            end
        elseif kind == "room" or kind == "bag" then
            local id = popup.id
            add(item(id), "tag")
            if kind == "room" then
                local donor = v.shelf[id]
                add(person(donor.studentId, donor.generation))
            end
            add(t("item." .. id .. ".desc"))
            add(t("item." .. id .. ".story"), "memo")
        elseif kind == "reset" then
            add(ui("confirm"))
            add(ui("delete"), "option", {kind = "reset", id = "confirm"})
        elseif kind == "provinces" then
            add(ui("localPrivacy"), "note")
            list_page(catalog.provinces, 6, function(name, i)
                add(i .. ".  " .. province_label(name), "option",
                    {kind = "province", id = name, index = i})
            end)
        elseif kind == "districts" then
            add(province_label(popup.id), "tag")
            local names = {"_all"}
            for _, name in ipairs(regions.districts(catalog, popup.id)) do table.insert(names, name) end
            list_page(names, 5, function(name, i)
                add(i .. ".  " .. (name == "_all" and ui("unlisted") or name), "option",
                    {kind = "region", index = i, region = {ctpv = popup.id, sgg = name}})
            end)
            add("6.  " .. ui("provinces"), "link", {kind = "returnList", index = 6})
        elseif kind == "nearby" then
            local data = catalog.welfare
            local rows, n = regions.results(data, v.region, priorities(v))
            local heading = location() .. "   /   " .. ui("regionCounts", {["local"] = n, national = #rows - n}):gsub(" · ", "   /   ")
            if n > 0 and n < #rows then
                add(heading .. "   /   5. " .. ui(popup.localOnly and "showAll" or "localOnly"),
                    "link", {kind = "toggleLocal", index = 5})
                if popup.localOnly then
                    local filtered = {}
                    for _, row in ipairs(rows) do
                        if row.scope ~= "national" then table.insert(filtered, row) end
                    end
                    rows = filtered
                end
            else
                add(heading, "tag")
            end
            if v.locale == "en" then add(welfare_en_note, "note") end
            if data and data.sample then add(ui("sample"), "note") end
            if n == 0 then add(ui("noLocal"), "tag") end
            if n == 0 or v.region.sgg == "_all" then
                add("4.  " .. ui("bokjiro"), "link", {kind = "url", id = search_url, index = 4})
            end
            add("6.  " .. ui("change"), "link", {kind = "popup", id = "provinces", index = 6})
            list_page(rows, 3, function(entry, i)
                local scope = entry.scope == "national" and ui("national")
                    or (entry.scope == "province" and ui("common") or v.region.sgg)
                add(i .. ".  [" .. scope .. "]  " .. entry.item.title, "option",
                    {kind = "service", index = i, item = entry.item}, ui(entry.category))
            end)
        elseif kind == "service" then
            service(popup.item)
            add("6.  " .. ui("list"), "option", {kind = "returnList", index = 6})
        elseif kind == "support" then
            if v.locale == "en" then add(welfare_en_note, "note") end
            local rows = cards.matches(v)
            card.count = #rows
            service(rows[popup.index])
        end
        return card
    end

    local screen = v.screen
    if screen == "welcome" then
        card.compact = true
        add(ui("generation", {n = v.generation}) .. "  /  ROOM 304", "tag")
        add(ui("welcome"), "title")
        add(ui("intro"))
        add(ui("rules"))
        add(ui("legacy"), "tag")
        primary("start", "start")
    elseif screen == "student" then
        local key = "student." .. v.studentId
        add(ui("student") .. "  /  " .. ui("generation", {n = v.generation}), "tag")
        add(t(key .. ".name"), "title")
        add(t(key .. ".profile"), "tag")
        add(t(key .. ".intro"))
        primary("enter", "enter")
    elseif screen == "focus" then
        add(ui("focus"), "title")
        add(ui("focusHelp"), "note")
        for i = 1, 4 do
            add(i .. ".  " .. t("focus." .. i .. ".name"), "option",
                {kind = "focus", index = i}, t("focus." .. i .. ".hint"))
        end
    elseif screen == "event" or screen == "result" then
        local event = events[v.eventId]
        local actor = event and event.who and t("character." .. event.who .. ".name") or ui("campus")
        if v.arc then actor = ui("arc", {name = t("character." .. v.arc.char .. ".name"), n = v.arc.stage}) end
        actor = actor:gsub(" · ", "  ")
        card.who = event and event.who
        if card.who then
            local intro = t("character." .. card.who .. ".desc"):match("^([^%.]+)%.")
            if intro and #intro < 58 then actor = actor .. ", " .. intro end
        end
        card.story = ui("story", {n = v.turn})
        add(actor .. (v.scheduled and "    /    " .. ui("scheduled") or ""), "tag")
        add(t("event." .. v.eventId .. ".title"), "title")
        if screen == "event" then
            if v.turn == 1 then changes(v.focusChanges) end
            add(t("event." .. v.eventId .. ".text"))
            for i, option in ipairs(v.options) do
                local hint = option.hintKey and t(option.hintKey) or ""
                if option.heirloom then hint = item(option.heirloom) .. " · " .. hint end
                local trait = option.trait and t("trait." .. option.trait .. ".name")
                add(i .. ".  " .. t(option.labelKey), "option", {kind = "choose", index = i}, hint, trait)
            end
        else
            add(ui("result"), "note")
            result()
            primary("next", "next")
        end
    elseif screen == "ending" then
        result()
        add(ui(#v.causes > 0 and "drop" or "graduate"), "title")
        add(ending(v))
        local causes = {}
        for i, key in ipairs(v.causes) do causes[i] = ui(key) end
        if #causes > 0 then add(ui("causes") .. " · " .. table.concat(causes, ", "), "note") end
        add(ui("summary", {n = (v.sem - 1) * 3 + v.turn, items = #v.inventory}), "note")
        for _, key in ipairs({"learned", "missed"}) do
            if #v[key] > 0 then add(ui(key), "title") end
            for _, id in ipairs(v[key]) do lesson(id) end
        end
        lineage(v.links, person(v.studentId, v.generation))
        if catalog.welfare then
            local seen, help = {}, {}
            for _, scene in ipairs(v.help) do
                local label = ui(scene.kind) .. " · " .. (scene.itemId and item(scene.itemId) or ui(scene.resourceId))
                if not seen[label] then table.insert(help, label) end
                seen[label] = true
            end
            add(table.concat(help, "   /   "), "note")
        end
        local saved = location()
        add("1.  " .. ui("nearby"), "link",
            {kind = "popup", id = saved and "nearby" or "provinces", index = 1}, saved or ui("localFirst"))
        local matches = cards.matches(v)
        if #matches > 0 then
            add("2.  " .. ui("support") .. "  (" .. #matches .. ")", "link",
                {kind = "popup", id = "support", index = 2}, catalog.welfare.sample and ui("sample") or matches[1].title)
        end
        primary(#v.inventory == 0 and "record" or "pick", "next")
    elseif screen == "leave" then
        add(ui("leave"), "title")
        for _, id in ipairs(v.inventory) do
            add(item(id), "option", {kind = "record", id = id},
                t("item." .. id .. ".story"))
        end
    elseif screen == "saved" then
        add(ui("saved"), "tag")
        add(person(v.studentId, v.generation), "title")
        add(ending(v))
        if v.itemId then
            add(ui("donated") .. "   " .. item(v.itemId), "tag")
            add(t("item." .. v.itemId .. ".story"), "memo")
        else add(ui("noItem"), "note") end
        primary("start", "start")
    end
    return card
end

return cards
