local archive = {}
-- Keep the source order available to page() without persisting the catalog.
local catalogs = setmetatable({}, {__mode = "k"})

function archive.bind(meta, catalog)
    catalogs[meta] = catalog
    return meta
end

function archive.new(catalog)
    return archive.bind({
        version = 1, locale = "ko", nextGeneration = 1, shelf = {}, learned = {}, album = {}
    }, catalog)
end

function archive.copy(value)
    if type(value) ~= "table" then return value end
    local result = {}
    for k, v in pairs(value) do result[k] = archive.copy(v) end
    return result
end

function archive.collect(meta, run)
    if run.phase ~= "ending" then return nil, {code = "BAD_PHASE", path = "phase"} end
    archive.bind(meta, run.catalog)
    local changed = false
    for _, id in ipairs(run.learned) do
        if not meta.learned[id] then
            changed, meta.learned[id] = true, true
        end
    end
    return changed
end

function archive.record(meta, run, itemId)
    if run.recorded then return nil, {code = "ALREADY_RECORDED", path = "generation"} end
    if run.phase ~= "ending" then return nil, {code = "BAD_PHASE", path = "phase"} end
    if (itemId == nil and #run.inventory > 0) or (itemId ~= nil and not run.owned[itemId]) then
        return nil, {code = "NOT_OWNED", path = "itemId"}
    end
    local entry = {
        generation = meta.nextGeneration, studentId = run.studentId, semester = run.sem,
        endingKey = run.endingKey, friendId = run.friendId, itemId = itemId,
        causes = archive.copy(run.causes), links = archive.copy(run.links)
    }
    table.insert(meta.album, entry)
    if itemId then
        meta.shelf[itemId] = {generation = entry.generation, studentId = entry.studentId}
    end
    run.recorded, meta.nextGeneration = entry.generation, entry.generation + 1
    return entry
end

local function positive(n)
    return type(n) == "number" and n > 0 and n % 1 == 0
end

function archive.page(meta, kind, page, size)
    if not positive(page) or not positive(size) then
        return nil, {code = "BAD_INDEX", path = not positive(page) and "page" or "size"}
    end
    local rows, offset = {}, (page - 1) * size
    if kind == "album" then
        local last = #meta.album - offset
        for i = last, math.max(1, last - size + 1), -1 do
            table.insert(rows, archive.copy(meta.album[i]))
        end
        return rows, #meta.album
    end
    if kind ~= "book" then return nil, {code = "BAD_KIND", path = "kind"} end
    local total, known, past = 0, {}, {}
    local function add(id)
        total = total + 1
        if total > offset and #rows < size then table.insert(rows, id) end
    end
    local catalog = catalogs[meta]
    for _, lesson in ipairs(catalog and catalog.lessons or {}) do
        known[lesson.id] = true
        if meta.learned[lesson.id] then add(lesson.id) end
    end
    for id in pairs(meta.learned) do
        if not known[id] then table.insert(past, id) end
    end
    table.sort(past)
    for _, id in ipairs(past) do add(id) end
    return rows, total
end

return archive
