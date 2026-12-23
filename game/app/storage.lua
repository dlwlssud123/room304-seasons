local archive = require("logic.archive")
local storage = {}
local header = "history_v1"
local limit, batch = 384 * 1024, 32
-- Only the committed header owns these parts. Session-only state never goes on disk.
local parts = setmetatable({}, {__mode = "k"})
local warnings = setmetatable({}, {__mode = "k"})
local browserTokens = setmetatable({}, {__mode = "k"})

local function fail(code, path)
    return nil, {code = code, path = path}
end

local function integer(n, max)
    return type(n) == "number" and n >= 1 and n % 1 == 0 and (not max or n <= max)
end

local function id(s)
    return type(s) == "string" and s:find("%S") ~= nil
end

local function region_name(s)
    -- Locale-dependent %c also matches some bytes in UTF-8 Korean names on Windows.
    return id(s) and #s <= 160 and not s:find("[%z\1-\31\127]")
end

local function valid_region(r)
    return type(r) == "table" and region_name(r.ctpv) and region_name(r.sgg)
end

local function array(t)
    if type(t) ~= "table" then return false end
    local n = 0
    for key in pairs(t) do
        if not integer(key, #t) then return false end
        n = n + 1
    end
    return n == #t
end

local graduations = {
    ["ui.ending.graduate"] = true, ["ui.ending.graduate_grade"] = true,
    ["ui.ending.graduate_money"] = true, ["ui.ending.friend"] = true
}

local function valid_entry(e, generation, shelf)
    if type(e) ~= "table" or e.generation ~= generation or not id(e.studentId)
        or not integer(e.semester, 8) or not id(e.endingKey)
        or (e.friendId ~= nil and not id(e.friendId))
        or (e.itemId ~= nil and not id(e.itemId))
        or not array(e.causes) or not array(e.links) then return false end
    local seen = {}
    for _, cause in ipairs(e.causes) do
        if seen[cause] or (cause ~= "money" and cause ~= "mental" and cause ~= "grade") then return false end
        seen[cause] = true
    end
    if e.causes[1] then
        if e.endingKey ~= "ui.ending." .. e.causes[1] then return false end
    elseif e.semester ~= 8 or not graduations[e.endingKey] then return false end
    if (e.endingKey == "ui.ending.friend") ~= (e.friendId ~= nil) then return false end
    for _, link in ipairs(e.links) do
        if type(link) ~= "table" or not id(link.itemId) or not id(link.eventId)
            or not integer(link.semester, e.semester) or not integer(link.turn, 3) then return false end
        local donor = shelf[link.itemId]
        if not donor or donor.generation ~= link.fromGeneration
            or donor.studentId ~= link.fromStudentId then return false end
    end
    if e.itemId then shelf[e.itemId] = e end
    return true
end

local function validate(meta)
    if meta.region ~= nil and not valid_region(meta.region) then return fail("BAD_SAVE", "region") end
    if (meta.locale ~= "ko" and meta.locale ~= "en") or type(meta.learned) ~= "table"
        or type(meta.shelf) ~= "table" or not array(meta.album)
        or meta.nextGeneration ~= #meta.album + 1 then return fail("BAD_SAVE", header) end
    for key, value in pairs(meta.learned) do
        if not id(key) or value ~= true then return fail("BAD_SAVE", "learned") end
    end
    local shelf = {}
    for i, entry in ipairs(meta.album) do
        if not valid_entry(entry, i, shelf) then return fail("BAD_SAVE", "album." .. i) end
    end
    for item, donor in pairs(meta.shelf) do
        local e = shelf[item]
        if not e or type(donor) ~= "table" or donor.generation ~= e.generation
            or donor.studentId ~= e.studentId then return fail("BAD_SAVE", "shelf") end
        shelf[item] = nil
    end
    if next(shelf) then return fail("BAD_SAVE", "shelf") end
    return true
end

local function filename(name)
    return sys.get_save_file("room304", name)
end

local function part_name(number)
    return header .. "_" .. string.format("%d", number)
end

local function default_locale()
    local lang
    if type(html5) == "table" and type(html5.run) == "function" then
        local ok, res = pcall(html5.run, "(navigator.language || navigator.userLanguage || '')")
        if ok and type(res) == "string" and res ~= "" then lang = res end
    end
    if not lang and type(sys) == "table" and type(sys.get_sys_info) == "function" then
        local ok, info = pcall(sys.get_sys_info)
        if ok and type(info) == "table" and type(info.language) == "string" and info.language ~= "" then
            lang = info.language
        end
    end
    if not lang then return "ko" end
    return lang:lower():match("^ko") and "ko" or "en"
end

local function fresh_archive(locale)
    local meta = archive.new()
    meta.locale = (locale == "ko" or locale == "en") and locale or default_locale()
    return meta
end

-- Tabs can have independent filesystem caches. Share only a change marker.
local function browser_token(update)
    if type(html5) ~= "table" or type(html5.run) ~= "function" then return nil end
    local code = update and [[localStorage.setItem('room304.history_v1.change', Date.now() + ':' + Math.random()); ]] or ""
    local ok, result = pcall(html5.run, "(function(){try{" .. code ..
        "return localStorage.getItem('room304.history_v1.change') || '';}catch(e){return '';}})()")
    if ok and type(result) == "string" then return result end
end

-- Empty slots start at zero. Legacy v1 headers count as revision one.
local function revision(disk)
    if type(disk) ~= "table" then return nil end
    if not next(disk) then return 0 end
    if disk.version ~= 1 then return nil end
    if disk.revision == nil then return 1 end
    if integer(disk.revision) then return disk.revision end
end

local function read()
    local meta = sys.load(filename(header))
    if type(meta) ~= "table" then return fail("BAD_SAVE", header) end
    if not next(meta) then return fresh_archive() end
    if not integer(meta.version) then return fail("BAD_SAVE", "version") end
    if meta.version ~= 1 then return fail("UNSUPPORTED_VERSION", "version") end
    meta.revision = revision(meta)
    if not meta.revision then return fail("BAD_SAVE", "revision") end
    local index = meta.parts
    if index == nil then index = {} end
    if not array(index) or not array(meta.album) then return fail("BAD_SAVE", header) end
    local album = {}
    for i, part in ipairs(index) do
        local name = part_name(i)
        if type(part) ~= "table" or part.number ~= i or part.first ~= #album + 1
            or part.last ~= i * batch then return fail("BAD_SAVE", name) end
        local rows = sys.load(filename(name))
        if not array(rows) or #rows ~= batch then return fail("BAD_SAVE", name) end
        for _, row in ipairs(rows) do table.insert(album, row) end
    end
    for _, row in ipairs(meta.album) do table.insert(album, row) end
    meta.album, meta.parts = album, nil
    -- A missing or malformed optional preference must not lock the album.
    local r = meta.region
    meta.region = valid_region(r) and {ctpv = r.ctpv, sgg = r.sgg} or nil
    local ok, err = validate(meta)
    if not ok then return nil, err end
    parts[meta] = index
    return meta
end

function storage.load()
    local token = browser_token(false)
    local ok, meta, err = pcall(read)
    if ok and meta then
        browserTokens[meta] = token
        return meta
    end
    if not ok then err = {code = "BAD_SAVE", path = header} end
    local fresh = fresh_archive()
    browserTokens[fresh] = token
    warnings[fresh] = err
    return fresh, err
end

function storage.warning(meta)
    return warnings[meta]
end

local function measure(data, name)
    local ok, bytes = pcall(sys.serialize, data)
    if not ok or type(bytes) ~= "string" then return fail("SERIALIZE_FAILED", name) end
    return #bytes
end

local function write(name, data)
    -- Defold returns no value on success and raises an error on failure.
    local ok, result = pcall(sys.save, filename(name), data)
    if not ok or result == false then return fail("SAVE_FAILED", name) end
    return true
end

local function commit(meta, reset)
    if type(meta) ~= "table" or not integer(meta.version) then return fail("BAD_SAVE", "version") end
    if meta.version ~= 1 then return fail("UNSUPPORTED_VERSION", "version") end
    local valid, problem = validate(meta)
    if not valid then return nil, problem end
    -- Guard all numbered parts as well as the final header.
    local readable, diskHeader = pcall(sys.load, filename(header))
    if not readable and not reset then return fail("SAVE_FAILED", header) end
    local current = readable and revision(diskHeader) or nil
    local token = browserTokens[meta]
    if (not reset and current ~= (meta.revision or 0)) or
        (token ~= nil and token ~= browser_token(false)) then
        return fail("SAVE_CONFLICT", header)
    end
    local index = archive.copy(parts[meta] or {})
    local oldCount = #index
    local disk = {
        version = 1, revision = (current or 0) + 1, locale = meta.locale, nextGeneration = meta.nextGeneration,
        shelf = meta.shelf, learned = meta.learned, album = {}, region = meta.region
    }
    for i = #index * batch + 1, #meta.album do table.insert(disk.album, meta.album[i]) end
    if oldCount > 0 then disk.parts = index end
    while true do
        local size, err = measure(disk, header)
        if size and size <= limit then break end
        -- A large unsaved backlog can already exceed sys.serialize's own buffer.
        if #disk.album < batch then
            if err then return nil, err end
            return fail("SAVE_TOO_LARGE", header)
        end
        local number = #index + 1
        local name, rows = part_name(number), {}
        for i = 1, batch do rows[i] = table.remove(disk.album, 1) end
        local bytes, problem = measure(rows, name)
        if not bytes then return nil, problem end
        if bytes > limit then return fail("SAVE_TOO_LARGE", name) end
        local ok, failure = write(name, rows)
        if not ok then return nil, failure end
        index[number] = {number = number, first = (number - 1) * batch + 1, last = number * batch}
        disk.parts = index
    end
    local ok, err = write(header, disk)
    if not ok then return nil, err end
    parts[meta] = index
    meta.revision = disk.revision
    browserTokens[meta] = browser_token(true)
    return true
end

local function save(meta, reset)
    if warnings[meta] then return nil, warnings[meta] end
    local ok, saved, err = pcall(commit, meta, reset)
    if not ok then return fail("SAVE_FAILED", header) end
    return saved, err
end

function storage.save(meta)
    return save(meta, false)
end

function storage.reset(confirmed, locale, prior)
    if confirmed ~= true then return fail("CONFIRM_REQUIRED", "confirmed") end
    local meta = fresh_archive(locale)
    if prior then
        -- A damaged slot may be reset explicitly, unless another session repaired it.
        if warnings[prior] then
            local _, problem = storage.load()
            if not problem then return fail("SAVE_CONFLICT", header) end
        end
        meta.revision = prior.revision
        browserTokens[meta] = browserTokens[prior]
    end
    local ok, err = save(meta, not prior or warnings[prior] ~= nil)
    if not ok then return nil, err end
    return meta
end

return storage
