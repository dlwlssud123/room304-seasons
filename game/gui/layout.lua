local layout = {}
local sizes = {title = 27, body = 20, note = 17, tag = 17, option = 19, hint = 16, link = 18, memo = 26}
-- Defold runs Lua 5.1. Never split a UTF-8 continuation byte.
local rune = "[%z\1-\127\194-\244][\128-\191]*"

function layout.wrap(text, width, measure)
    local lines = {}
    for paragraph in (text .. "\n"):gmatch("(.-)\n") do
        local line = ""
        for word in paragraph:gmatch("%S+") do
            local candidate = line == "" and word or line .. " " .. word
            if measure(candidate) <= width then
                line = candidate
            else
                if line ~= "" then table.insert(lines, line) end
                line = ""
                for ch in word:gmatch(rune) do
                    if line ~= "" and measure(line .. ch) > width then
                        table.insert(lines, line)
                        line = ""
                    end
                    line = line .. ch
                end
            end
        end
        table.insert(lines, line)
    end
    return lines
end

local function make_lines(block, width, measure)
    local lines = {}
    local function append(text, style, indent)
        local size = sizes[style]
        local font = style == "memo" and "pen" or "ui"
        local function length(s) return measure(s, size, font) end
        for _, line in ipairs(layout.wrap(text, width - (indent or 0), length)) do
            table.insert(lines, {text = line, size = size, font = font, style = style, h = size + 8})
        end
    end
    -- Reserve space for a page-local digit before the actual page is known.
    local record = block.action and block.action.kind == "record"
    append(block.text, block.style, record and measure("0.  ", sizes.option, "ui"))
    if block.hint and block.hint ~= "" then append(block.hint, "hint") end
    return lines
end

function layout.pages(blocks, width, height, measure)
    local pages = {}
    local prepared, firstChoice, choiceHeight = {}, nil, 0
    for i, block in ipairs(blocks) do
        local pad = block.action and 16 or 0
        local lines = make_lines(block, width - (block.action and 36 or 0), measure)
        local total = pad
        for _, line in ipairs(lines) do total = total + line.h end
        prepared[i] = {lines = lines, pad = pad, total = total, action = block.action}
        if block.action and block.action.kind == "choose" then
            firstChoice = firstChoice or i
            choiceHeight = choiceHeight + total + 10
        end
    end
    local page
    local function advance()
        page = {used = 0, records = 0}
        table.insert(pages, page)
    end
    advance()
    for i, block in ipairs(prepared) do
        local pad, lines, total = block.pad, block.lines, block.total
        -- Keep all alternatives together whenever they fit on a fresh page.
        if i == firstChoice and choiceHeight - 10 <= height then total = choiceHeight - 10 end
        local record = block.action and block.action.kind == "record"
        if (record and page.records == 6) or (page.used > 0 and page.used + total > height) then advance() end
        local item = {lines = {}, h = pad, y = page.used}
        for _, line in ipairs(lines) do
            if page.used + item.h + line.h > height then
                -- Only the last part of an unusually long option is actionable.
                table.insert(page, item)
                advance()
                item = {lines = {}, h = pad, y = 0}
            end
            table.insert(item.lines, line)
            item.h = item.h + line.h
        end
        item.action = block.action
        if record then
            page.records = page.records + 1
            item.action = {kind = "record", id = block.action.id, index = page.records}
            item.lines[1].text = page.records .. ". " .. item.lines[1].text
        end
        table.insert(page, item)
        page.used = page.used + item.h + 10
    end
    return pages
end

local sheetSizes = {title = 28, body = 17, note = 15, tag = 15, memo = 24}
local sheetSteps = {title = 35, body = 25, note = 21, tag = 20, memo = 27}

local function write(lines, text, width, size, step, style, font, measure)
    local function length(s) return measure(s, size, font) end
    for _, s in ipairs(layout.wrap(text, width, length)) do
        table.insert(lines, {text = s, size = size, font = font, style = style, y = lines.h + step / 2})
        lines.h = lines.h + step
    end
end

-- The sheet and the notes have independent widths. Never separate a hint from its choice.
function layout.story(card, measure)
    local sheet, notes = {h = 0}, {}
    local total = 0
    for _, block in ipairs(card.blocks) do
        if block.action then
            local lines = {h = block.trait and 32 or 10, action = block.action, trait = block.trait}
            write(lines, block.text, 350, 25, 26, "option", "pen", measure)
            if block.hint and block.hint ~= "" then
                lines.h = lines.h + 3
                write(lines, block.hint, 350, 14, 18, "hint", "ui", measure)
            end
            lines.h = lines.h + 11
            total = total + lines.h + 11
            table.insert(notes, lines)
        else
            local style = block.style
            local size, step = sheetSizes[style], sheetSteps[style]
            if card.compact and style == "body" then size, step = 16, 22 end
            local font = style == "memo" and "pen" or "ui"
            write(sheet, block.text, 426, size, step, style, font, measure)
            sheet.h = sheet.h + (style == "title" and 9 or 5)
        end
    end
    local pages = {{h = 0}}
    local limit = total - 11 <= 327 and 327 or 281
    -- Prefer two choices on each page when all four cannot fit together.
    local pairsFit = #notes == 4 and limit == 281
        and notes[1].h + notes[2].h + 11 <= limit
        and notes[3].h + notes[4].h + 11 <= limit
    for i, note in ipairs(notes) do
        local page = pages[#pages]
        if (pairsFit and i == 3) or (page.h > 0 and page.h + note.h > limit) then
            page = {h = 0}
            table.insert(pages, page)
        end
        table.insert(page, note)
        page.h = page.h + note.h + 11
    end
    return sheet, pages
end

return layout
