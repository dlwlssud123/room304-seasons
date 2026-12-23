local regions = {}

local function area(data, ctpv)
    return data and data.areas and data.areas[ctpv]
end

function regions.label(data, ctpv)
    local alias = area(data, ctpv)
    return alias and alias.label or ctpv
end

function regions.districts(catalog, ctpv)
    local data = catalog.welfare
    local alias = area(data, ctpv)
    if alias then return alias.sggs end
    for _, region in ipairs(data and data.regions or {}) do
        if region.ctpv == ctpv then return region.sggs end
    end
    return {}
end

function regions.valid(catalog, selection)
    if type(selection) ~= "table" then return false end
    for _, name in ipairs(catalog.provinces or {}) do
        if name == selection.ctpv then
            if selection.sgg == "_all" then return true end
            for _, sgg in ipairs(regions.districts(catalog, name)) do
                if selection.sgg == sgg then return true end
            end
            break
        end
    end
    return false
end

-- Preserve the collection order within each scope. A district match owns duplicate IDs.
function regions.results(data, selection, priorities)
    local localData = data and data["local"]
    local alias = area(data, selection.ctpv)
    local province = localData and localData[selection.ctpv] or {}
    local merged = alias and localData and localData[alias.ctpv] or {}
    local rows, seen, rank = {}, {}, {}
    for i, cat in ipairs(priorities) do rank[cat] = rank[cat] or i end
    local function append(list, scope, category)
        for _, row in ipairs(list or {}) do
            if not seen[row.id] and not (scope == "national" and row.localOnly) then
                seen[row.id] = true
                local cat = category or row.category
                table.insert(rows, {item = row, scope = scope, category = cat,
                    rank = rank[cat] or #priorities + 1, order = #rows + 1})
            end
        end
    end
    if selection.sgg ~= "_all" then
        append(province[selection.sgg], "district")
        append(merged[selection.sgg], "district")
    end
    append(province._all, "province")
    append(merged._all, "province")
    local localCount = #rows
    local categories = {}
    for cat in pairs(data and data.categories or {}) do table.insert(categories, cat) end
    -- National services can have multiple categories. Deduplicate under the best match.
    table.sort(categories, function(a, b)
        local first, second = rank[a] or math.huge, rank[b] or math.huge
        if first ~= second then return first < second end
        return a < b
    end)
    for _, cat in ipairs(categories) do append(data.categories[cat], "national", cat) end
    table.sort(rows, function(a, b)
        if a.rank ~= b.rank then return a.rank < b.rank end
        return a.order < b.order
    end)
    return rows, localCount
end

return regions
