package.path = "game/?.lua;tests/?.lua;" .. package.path

dofile("tests/engine.lua")
dofile("tests/archive.lua")
if arg[1] then
    dofile("tests/parity.lua")
else
    print("Run node tools/export_cases.mjs for JS parity.")
end
