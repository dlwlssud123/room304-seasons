local i18n = {}
local ko = require("generated.ko")
local en = require("generated.en")
local reported = {}

local ready = next(ko) ~= nil
for k in pairs(ko) do
    if not en[k] then ready = false break end
end
i18n.english = ready

function i18n.t(locale, key, args)
    local text = locale == "en" and en[key] or nil
    if not text then
        local name = locale .. "." .. key
        if (locale ~= "ko" or not ko[key]) and not reported[name] then
            reported[name] = true
            print("[room304] missing translation " .. name)
        end
        text = ko[key] or ko["ui.unknown"] or "?"
    end
    return (text:gsub("{([%a_][%w_]*)}", function(name)
        if args and args[name] ~= nil then return tostring(args[name]) end
        return "{" .. name .. "}"
    end))
end

return i18n
