local rng = {}
rng.__index = rng
local modulus = 4294967296

function rng.new(seed)
    if type(seed) ~= "number" or seed % 1 ~= 0 then
        return nil, {code = "BAD_SEED", path = "seed"}
    end
    return setmetatable({state = seed % modulus}, rng)
end

function rng:next()
    -- The largest intermediate integer fits exactly in a LuaJIT double.
    self.state = (1664525 * self.state + 1013904223) % modulus
    return self.state / modulus
end

return rng
