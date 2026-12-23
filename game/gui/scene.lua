-- Coordinates are in the 1280 x 720 room, origin at top left.
local catalog = require("generated.catalog")
local i18n = require("app.i18n")
local cards = require("gui.cards")
local layout = require("gui.layout")
local scene = {}

local wall, night, mint, floor = 0x3B4560, 0x23304A, 0x9DBDB0, 0xD2A54E
local paper, ink, stamp, corridor = 0xFAFAF5, 0x2A2724, 0xC7372F, 0xEEF3DF
local wood, white, muted = 0x8A6A44, 0xFFFFFF, 0x665D51
local colors = {tag = 0x51645F, note = muted, hint = 0x63562A, link = night, title = night}
local seasons = {"bloom", "rain", "autumn", "snow"}
local seasonKeys = {"spring", "summer", "autumn", "winter"}
local objects = {}
for _, item in ipairs(catalog.items) do objects[item.id] = true end

local function push(s, d)
    d.angle, d.alpha = d.angle or 0, d.alpha or 1
    d.group = s.group
    s.nodes[#s.nodes+1] = d
    return d
end

local function box(s, x, y, w, h, tint, angle, alpha)
    return push(s, {kind = "box", x = x+w/2, y = y+h/2, w = w, h = h,
        tint = tint, angle = angle, alpha = alpha})
end

local function art(s, sprite, x, y, w, h, angle, alpha)
    local d = box(s, x, y, w, h, white, angle, alpha)
    d.kind, d.sprite = "art", sprite
    return d
end

local function text(s, value, x, y, width, size, tint, font, center)
    if not value or value == "" then return end
    font = font or "ui"
    local actual = s.measure(value, size, font)
    if actual > width then size, actual = size * width / actual, width end
    return push(s, {kind = "text", text = value, x = x + (center and (width-actual)/2 or 0),
        y = y, w = actual, h = size, tint = tint or ink, font = font})
end

-- Rotate the writing, its hit area and the cast shadow as one object.
local function tilt(s, first, x, y, degrees)
    local a = math.rad(degrees)
    local c, t = math.cos(a), math.sin(a)
    for i = first, #s.nodes do
        local d = s.nodes[i]
        local dx, dy = d.x-x, d.y-y
        d.x, d.y = x + dx*c - dy*t, y + dx*t + dy*c
        d.angle = d.angle + degrees
    end
end

local function paper_sheet(s, x, y, w, h, tint)
    art(s, "shadow", x-10, y-3, w+22, h+21)
    box(s, x, y+3, w, h, 0x161920, nil, .28)
    return box(s, x, y, w, h, tint or paper)
end

local function popup(id, value)
    return {kind = "popup", id = id, value = value}
end

local function sign(s, label, x, y, w, action, hotkey, dark)
    local face = box(s, x, y, w, 40, dark and night or 0xE9E2D0)
    face.action, face.hotkey = action, hotkey
    text(s, label, x+6, y+20, w-12, 17, dark and paper or night, "ui", true)
    box(s, x, y+38, w, 2, ink, 0, .32)
end

local function window(s)
    local sem = s.v.sem or 1
    local year = math.floor((sem+1)/2)
    local season = (sem%2 == 1 and 1 or 3) + ((s.v.turn or 0) >= 2 and 1 or 0)
    box(s, 59, 39, 316, 224, night)
    box(s, 64, 40, 306, 212, 0xCFD3CC)
    art(s, seasons[season], 76, 52, 282, 188)
    box(s, 213, 52, 8, 188, 0xCFD3CC)
    box(s, 55, 251, 324, 9, 0x9AA09A)
    box(s, 55, 247, 324, 6, 0xEEEDE3)
    local first = #s.nodes+1
    paper_sheet(s, 393, 53, 98, 113)
    box(s, 393, 53, 98, 11, mint)
    text(s, s.ui("sem", {n = sem}), 399, 90, 86, 35, ink, "pen", true)
    box(s, 406, 108, 72, 1, 0xBEB6A4)
    text(s, s.ui("year", {n = year}), 398, 125, 88, 21, ink, "pen", true)
    text(s, s.ui(seasonKeys[season]), 398, 148, 88, 14, muted, "ui", true)
    art(s, "pin", 426, 40, 31, 22)
    tilt(s, first, 442, 57, 2)
end

local function shelf(s)
    local ids, donors = {}, s.v.shelf
    for _, item in ipairs(catalog.items) do
        if donors[item.id] then table.insert(ids, item.id) end
    end
    for id in pairs(donors) do if not objects[id] then table.insert(ids, id) end end
    local pages = math.ceil(#ids/3)
    if s.v.screen == "saved" and s.v.itemId and s.justSaved then
        for i, id in ipairs(ids) do
            if id == s.v.itemId then s.shelf = math.ceil(i/3) end
        end
    end
    local first = (s.shelf-1)*3 + 1
    for _, x in ipairs({552, 869}) do
        box(s, x, 194, 8, 38, 0x6C5138)
        box(s, x-7, 199, 22, 6, 0x6C5138, 42)
    end
    box(s, 515, 190, 405, 21, night, 0, .55)
    box(s, 515, 185, 405, 15, wood)
    box(s, 515, 184, 405, 4, 0xC19768)
    if #ids == 0 then
        local begin = #s.nodes+1
        paper_sheet(s, 608, 123, 219, 56, 0xEDE5CE)
        text(s, s.ui("emptyShelf"), 614, 153, 207, 17, muted, "ui", true)
        art(s, "tape", 686, 112, 58, 19, -4)
        tilt(s, begin, 710, 157, -2)
    end
    for i = first, math.min(first+2,#ids) do
        local slot, id = i-first, ids[i]
        local x = 587+slot*130
        if s.v.screen == "saved" and id == s.v.itemId then s.group = "gift" end
        local sprite = objects[id] and "item_" .. id or "item_worn_notes"
        art(s, sprite, x-47, 98, 94, 87)
        box(s, x, 199, 1, 14, 0xCFC6B6)
        local begin = #s.nodes+1
        paper_sheet(s, x-60, 212, 120, 40)
        local title = s.t("item." .. id .. ".name")
        local lines = layout.wrap(title, 112, function(v) return s.measure(v, 19, "pen") end)
        for j, line in ipairs(lines) do
            text(s, line, x-56, 232+(j-(#lines+1)/2)*16, 112, 19, ink, "pen", true)
        end
        tilt(s, begin, x, 212, ({-3, 2, 4})[slot+1])
        box(s, x-60, 99, 120, 153, white, 0, 0).action = popup("room", id)
        s.group = nil
    end
    if pages > 1 then
        local function arrow(x, page, label)
            sign(s, label, x, 141, 35, {kind = "shelf", indexTo = page})
        end
        if s.shelf > 1 then arrow(508,s.shelf-1,"<") end
        if s.shelf < pages then arrow(890,s.shelf+1,">") end
        text(s, s.shelf .. " / " .. pages, 669, 77, 96, 15, corridor, "ui", true)
    end
end

local function doorway(s, visitor)
    box(s, 976, 96, 248, 516, 0x6F8C82)
    box(s, 983, 103, 234, 503, 0x587468)
    art(s, "corridor", 990, 110, 220, 490)
    if visitor then
        s.group = "spill"
        art(s, "spill", 520, 600, 690, 120)
        s.group = "visitor"
        art(s, "person_" .. visitor, 997, 212, 144, 388)
    end
    s.group = visitor and "door" or nil
    art(s, "door", 990, 110, 220, 490)
    text(s, "304", 1064, 197, 72, 24, ink, "ui", true)
    s.group = nil
    text(s, s.ui("title"), 970, 52, 260, 24, paper, "ui", true)
    if s.v.studentId then
        text(s, s.t("student." .. s.v.studentId .. ".name"), 972, 79, 256, 15, mint, "ui", true)
    end
end

local function stats(s)
    local values = s.v.stats
    local money, mind, grade = values.money or 0, values.mental or 0, values.grade or 0
    for i = 1, money do
        local dx = (i-(money+1)/2) * math.min(16, 68/math.max(1, money-1))
        art(s, "bill", 128+dx, 550+(i%3)*3, 22, 32, dx*.33)
    end
    art(s, "wallet", 87, 565, 104, 50)
    for i = 1, mind do
        local a = (i-(mind+1)/2)*math.min(28,118/math.max(1,mind-1))
        if mind <= 3 then a = i%2 == 1 and -111+i*8 or 107 end
        local h = 38+(i%3)*5
        art(s, "leaf", 290+math.sin(math.rad(a))*h/2, 590-(1+math.cos(math.rad(a)))*h/2,
            20, h, a, mind <= 3 and .78 or 1)
    end
    art(s, "pot", 274, 582, 52, 35)
    for i = 1, grade do
        local x, y = 407+i%3*4, 615-i*7
        box(s, x, y, 91-i%3*3, 6, ({0x4D6380,0x9A5A48,0xCDB98F})[(i-1)%3+1])
        art(s, "pages", x+9, y, 72, 6)
        box(s, x+8, y+1, 2, 4, 0xEBD8AD)
        box(s, x+72, y+1, 2, 4, 0xEBD8AD)
    end
    for i, key in ipairs({"money","mental","grade"}) do
        local x, n = 139+(i-1)*159, values[key]
        box(s, x-62, 628, 124, 33, 0xEFE6CC, (i-2)*1.2)
        text(s, s.ui(i==2 and "heart" or key), x-55, 644, 51, 16, ink, "ui", true)
        text(s, (n or "-") .. "/10", x+1, 644, 54, 19, n and n<=3 and stamp or ink, "ui", true)
    end
end

local function desk(s)
    stats(s)
    for i, name in ipairs({"album","book"}) do
        local x = 566+(i-1)*187
        local first = #s.nodes+1
        local cover = i==1 and 0x475955 or 0x69483A
        box(s, x+2, 621, 171, 54, 0x574331)
        box(s, x, 617, 172, 53, 0xE2D4AE)
        box(s, x, 613, 172, 51, cover).action = popup(name)
        box(s, x+11, 613, 2, 51, 0xD3BE88)
        box(s, x+24, 623, 135, 31, paper)
        local label = s.ui(name)
        if i==1 then label = label .. "  " .. #s.session.meta.album end
        text(s, label, x+26, 638, 131, 17, ink, "ui", true)
        tilt(s, first, x+82, 640, i==1 and -2 or 1)
    end
    for i, name in ipairs({"bond","inventory"}) do
        local x = 967+(i-1)*151
        local first = #s.nodes+1
        paper_sheet(s, x, 630, 142, 46).action = popup(name)
        art(s, "tape", x+49, 622, 44, 14, -6)
        local label = s.ui(name)
        if i==2 then label = label .. "  " .. #s.v.inventory end
        text(s, label, x+5, 655, 132, 17, ink, "ui", true)
        tilt(s, first, x+70, 650, i==1 and 2 or -3)
    end
    local warning = s.v.warning
    local message = s.ui("keys")
    if warning then
        local conflict = warning.code=="SAVE_CONFLICT"
        local locked = conflict or warning.code=="BAD_SAVE" or warning.code=="UNSUPPORTED_VERSION"
        message = s.ui(conflict and "conflict" or locked and "readonly" or "failed")
        if not locked then sign(s, s.ui("retry"), 775, 678, 168, {kind="retry"}, nil, true) end
    end
    text(s, s.error or message, 80, 695, warning and 514 or 614, 15, paper)
    if s.v.screen == "welcome" or s.v.screen == "saved" then
        local x = warning and 610 or 786
        box(s, x, 678, 144, 40, white, 0, 0).action = popup("reset")
        text(s, s.ui("reset"), x, 696, 144, 15, paper, "ui", true)
    end
    local ko = s.v.locale=="ko"
    if catalog.english or i18n.english then
        local face = box(s, 967, 682, 142, 32, 0xE9E2D0)
        face.action = {kind="locale", id=ko and "en" or "ko"}
        text(s, s.ui("switchTo"), 973, 698, 130, 16, night, "ui", true)
        box(s, 967, 712, 142, 2, ink, 0, .32)
    end
    local menuFace = box(s, 1118, 682, 142, 32, night)
    menuFace.action = popup("menu")
    text(s, s.ui("menuButton"), 1124, 698, 130, 15, paper, "ui", true)
    box(s, 1118, 712, 142, 2, ink, 0, .32)
end

local function pager(s, number, count, x, y, nextLabel)
    if count < 2 then return end
    if number > 1 then
        sign(s, s.ui("prev"), x, y, 90, {kind = "page", indexTo = number-1}, "back")
    end
    text(s, number .. " / " .. count, x+94, y+20, 72, 16, ink, "ui", true)
    if number < count then
        sign(s, nextLabel or s.ui("more"), x+170, y, 126, {kind = "page", indexTo = number+1}, "forward", true)
    end
end

local notices = {support=true, provinces=true, districts=true, nearby=true, service=true}
local function document(s, card, pop)
    local pages = layout.pages(card.blocks, 664, 460, s.measure)
    local number = math.min(pop and s.popupPage or s.page, #pages)
    local x, y = pop and 308 or 180, pop and 110 or 44
    local kind = pop and pop.kind or s.v.screen
    if notices[kind] then
        box(s, 197, 21, 886, 678, wood)
        art(s, "cork", 209, 33, 862, 654)
        box(s, 531, 39, 218, 35, 0x534030)
        text(s, s.ui("notice"), 538, 55, 204, 20, paper, "ui", true)
    else
        box(s, x-67, y-38, 786, 604, kind=="book" and 0x69483A or 0x475955)
        box(s, x-55, y-38, 2, 604, 0xD6B879)
        box(s, x-23, y-19, 724, 562, 0xD0C9BA)
    end
    paper_sheet(s, x-30, y-24, 724, 562)
    if notices[kind] then
        art(s, "pin", x+2, y-34, 31, 22, -13)
        art(s, "pin", x+631, y-34, 31, 22, 8)
    else
        for i=1,5 do
            box(s, x-58, y+i*95-43, 40, 8, 0x98866E)
            box(s, x-58, y+i*95-42, 40, 2, 0xF6E6BC)
        end
        if kind == "album" then
            for i=1,15 do box(s,x,y+30*i+13,664,1,0xDFE1D8) end
        end
    end
    for _, block in ipairs(pages[number]) do
        local top = y+block.y
        if block.action then
            local a = block.action
            local tint = a.kind=="reset" and stamp or 0xC9DACA
            box(s, x, top, 664, block.h, tint, 0, .42).action = a
            box(s, x, top+block.h-1, 664, 1, tint)
            top = top+8
        end
        for _, line in ipairs(block.lines) do
            text(s, line.text, x+(block.action and 18 or 0), top+line.h/2,
                block.action and 628 or 664, line.size, colors[line.style], line.font)
            top = top+line.h
        end
    end
    if card.stamp and number==1 then
        local begin = #s.nodes+1
        art(s, "seal", x+550, y-12, 98, 61)
        text(s, card.stamp, x+555, y+18, 88, 36, stamp, "pen", true)
        tilt(s, begin, x+599, y+18, -10)
    elseif (kind=="bag" or kind=="room") and objects[pop.id] then
        art(s, "item_"..pop.id, x+530, y-12, 98, 88, 6)
    end
    if s.error and pop then text(s, s.error, x, y+468, 664, 15, stamp) end
    y = y+480
    pager(s, number, #pages, x, y)
    if number==#pages and card.primary then
        sign(s, card.primary.label, x+332, y, 332, card.primary, "enter", true)
    end
    if not pop then return end
    if card.count and card.count > 1 then
        if pop.index > 1 then
            sign(s, "<", x+320, y, 46, {kind="entry",indexTo=pop.index-1}, "back")
        end
        text(s, pop.index .. " / " .. card.count, x+370, y+20, 102, 16, muted, "ui", true)
        if pop.index < card.count then
            sign(s, ">", x+476, y, 46, {kind="entry",indexTo=pop.index+1}, "forward")
        end
    end
    sign(s, s.ui("close"), x+546, y, 118, {kind="close"}, nil, true)
end

local function stationery(s, card)
    local sheet, pages = layout.story(card, s.measure)
    if sheet.h > 259 and #pages[1] == 0 then return document(s, card) end
    local fit = math.min(1, 259/sheet.h)
    local h = math.max(132, sheet.h*fit+24)
    local x, y = 66, math.min(541-h, math.max(289, 384-h/2))
    local first = #s.nodes+1
    paper_sheet(s, x,y,474,h)
    for _, line in ipairs(sheet) do
        text(s, line.text, x+24, y+(h-sheet.h*fit)/2+line.y*fit, 426, line.size*fit, colors[line.style], line.font)
    end
    art(s,"tape",x+196,y-9,82,21,3)
    tilt(s, first, x+237,y+h/2,-1.25)
    if card.story then
        text(s, card.story, 390,207,104,16,paper,"ui",true)
    end
    local number = math.min(s.page, #pages)
    local page = pages[number]
    y = 269 + math.min(36, (327-(page.h-11))/2)
    if #pages>1 then y = 268 end
    for i, note in ipairs(page) do
        local begin = #s.nodes+1
        s.group = "note"..i
        art(s,"shadow",549,y-3,404,note.h+19)
        art(s,note.trait and "notebook" or "sticky",558,y,384,note.h).action = note.action
        if note.trait then
            local w = math.min(222, s.measure(note.trait,22,"pen")+32)
            box(s,583,y+5,w,25,0x315D52,-1)
            text(s,note.trait,587,y+17,w-8,22,paper,"pen",true)
        end
        for _, line in ipairs(note) do
            text(s,line.text,note.trait and 583 or 575,y+line.y,350,line.size,colors[line.style],line.font)
        end
        tilt(s,begin,750,y+note.h/2,({1.4,-1.1,1.8,-.7})[i] or 1)
        s.group = nil
        y = y+note.h+11
    end
    if #pages>1 then
        paper_sheet(s,592,553,312,50)
        local nextLabel
        for _,note in ipairs(pages[number+1] or {}) do
            if note.trait then nextLabel = s.ui("personalNext") end
        end
        pager(s,number,#pages,600,558,nextLabel)
    end
    if card.primary then
        local begin = #s.nodes+1
        paper_sheet(s,608,363,280,86,0xF0E7CB)
        art(s,"tape",706,352,84,23,-3)
        sign(s,card.primary.label .. "    >",622,390,252,card.primary,"enter",true)
        tilt(s,begin,748,406,2.7)
    end
end

function scene.build(s)
    s.nodes, s.group, s.modalStart = {}, nil, nil
    local card = cards.build(s.v, s.session.meta)
    s.visitor = card.who
    box(s,0,0,1280,720,wall)
    box(s,0,575,1280,19,night)
    box(s,0,590,1280,130,floor)
    for i=1,9 do box(s,127*i,589,2,145,wood,(5-i)*7,.4) end
    box(s,0,610,959,110,0x815C3B)
    box(s,0,610,959,65,0xB78C55)
    box(s,0,610,959,4,0xD9AF75)
    window(s)
    shelf(s)
    art(s,"lamp",0,188,109,428)
    art(s,"glow",-230,71,1060,668)
    doorway(s,card.who)
    desk(s)
    if s.v.screen=="ending" or s.v.screen=="leave" then
        -- The open binder covers the entire shelf and its page controls.
        for _,d in ipairs(s.nodes) do
            if d.action and (d.action.kind=="shelf" or d.action.id=="room") then d.action=nil end
        end
        document(s,card)
    else
        stationery(s,card)
    end
    if s.popup then
        s.modalStart = #s.nodes+1
        box(s,0,0,1280,720,0x10172A,0,.67)
        document(s,cards.build(s.v,s.session.meta,s.popup),s.popup)
    end
    for x=0,7 do
        for y=0,4 do art(s,"fibers",x*160,y*144,160,144) end
    end
    return s.nodes
end

return scene
