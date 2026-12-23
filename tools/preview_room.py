"""Render the GUI scene descriptions for design review (Pandoc Lua + Pillow)."""
import json
import math
from pathlib import Path
import subprocess
from functools import lru_cache

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "game/assets"
DEST = ROOT / "design/defold_targets"
S = 2

VIEWS = r"""
package.path = "game/?.lua;" .. package.path
local cards = require("gui.cards")
local scene, c = require("gui.scene"), require("generated.catalog")
local i18n, regions = require("app.i18n"), require("logic.regions")
local metrics = {ui={dofile("build/export/metrics.lua")}, pen={dofile("build/export/pen_metrics.lua")}}
local function measure(text, size, font)
    local m, w = metrics[font], 0
    for _,cp in utf8.codes(text) do w=w+assert(m[1][cp], cp) end
    return size*w/m[2]
end
local v = {locale="ko", screen="welcome", generation=1, stats={}, inventory={}, shelf={},
    bond={}, help={}, causes={}, learned={}, missed={}, links={}, changes={}, focusChanges={}}
local meta = {album={}, learned={}}
local s = {v=v, session={meta=meta}, page=1, shelf=1, popupPage=1, measure=measure}
s.t = function(key,args) return i18n.t(v.locale,key,args) end
s.ui = function(key,args) return s.t("ui."..key,args) end
local function capture(name, kind, id)
    s.popup = kind and {kind=kind, index=1, id=id} or nil
    local list = scene.build(s)
    for _,d in ipairs(list) do d.action=nil end
    io.write(pandoc.json.encode({name=name,nodes=list}),"\n")
end
capture("welcome")
v.studentId,v.sem,v.turn = c.students[1].id,1,0
v.stats = {money=3,mental=6,grade=5}
v.screen="student"
capture("student")
for i=1,3 do
    local student = c.students[i].id
    local item = c.items[i].id
    v.shelf[item]={studentId=student,generation=i}
    meta.album[i]={studentId=student,generation=i,semester=8,itemId=item,causes={},links={},endingKey="ui.ending.graduate"}
end
v.screen,v.generation="focus",4
capture("focus")
v.screen="event"
local engine, rng = require("logic.engine"), require("logic.rng")
local function visit(e, student)
    student = student or c.students[1]
    local run = assert(engine.new({students={student}, characters=c.characters,
        events={{id=e.id,choices=e.choices}}},rng.new(304),v.shelf))
    assert(engine.step(run,{kind="focus",index=1}))
    v.studentId,v.eventId,v.options,v.arc=student.id,e.id,run.options,e.arc
    v.resultKey=e.choices[run.options[1].index].resultKey
end
local seen={}
for _,e in ipairs(c.events) do
    if e.who and e.who~="tariq" and not seen[e.who] then
        seen[e.who]=true
        visit(e)
        v.sem,v.turn = e.who=="mina" and 1 or 2,2
        capture(e.who)
    end
end
for _,e in ipairs(c.events) do
    if e.id=="ev_tariq_visa_lab" then
        local needed = e.choices[3].req.heirloom
        v.shelf[needed] = {studentId=c.students[2].id,generation=2}
        visit(e)
        capture("choices_1")
        s.page=2
        capture("choices_2")
        v.shelf[needed]=nil
        s.page=1
    end
end
v.sem,v.turn=2,1
for _,e in ipairs(c.events) do
    if e.id=="ev_tariq_fever" then
        visit(e)
        capture("trait_1")
        s.page=2
        capture("trait_2")
        s.page=1
        visit(e,c.students[3])
    end
end
capture("tariq")
capture("ledger","album")
capture("memo","room","clinic_memo")
v.screen="result"
capture("result")
v.screen,v.endingKey,v.causes="ending","ui.ending.money",{"money"}
v.stats={money=0,mental=2,grade=7}
v.inventory={"electric_blanket","repair_kit"}
capture("ending")
if #cards.matches(v)>0 then capture("support","support") end
capture("provinces","provinces")
local province=c.provinces[1]
capture("districts","districts",province)
v.region={ctpv=province,sgg=regions.districts(c,province)[1] or "_all"}
capture("nearby","nearby")
v.screen="leave"
capture("leave")
v.screen,v.itemId="saved",v.inventory[1]
v.shelf[v.itemId]={studentId=v.studentId,generation=4}
s.justSaved=true
meta.album[4]={studentId=v.studentId,generation=4,semester=v.sem,itemId=v.itemId,
    causes=v.causes,links={},endingKey=v.endingKey}
capture("saved")
capture("withdrawal","album")

-- Representative English views (design/defold_targets/en_*.png)
v.locale="en"
s.justSaved, s.page, s.shelf, s.popupPage = false, 1, 1, 1
v.shelf, meta.album = {}, {}
v.studentId, v.sem, v.turn, v.generation = nil, 1, 0, 1
v.stats, v.inventory, v.causes = {}, {}, {}
v.screen="welcome"
capture("en_welcome")
capture("en_menu","menu")
v.studentId = c.students[1].id
v.stats = {money=3,mental=6,grade=5}
v.screen="student"
capture("en_student")
for i=1,3 do
    local student = c.students[i].id
    local item = c.items[i].id
    v.shelf[item]={studentId=student,generation=i}
    meta.album[i]={studentId=student,generation=i,semester=8,itemId=item,causes={},links={},endingKey="ui.ending.graduate"}
end
v.screen,v.generation="focus",4
capture("en_focus")
v.screen,v.sem,v.turn="event",2,1
for _,e in ipairs(c.events) do
    if e.id=="ev_tariq_fever" then
        visit(e)
        capture("en_tariq")
        s.page=2
        capture("en_trait_2")
        s.page=1
    end
end
capture("en_ledger","album")
v.screen,v.endingKey,v.causes="ending","ui.ending.money",{"money"}
v.stats={money=0,mental=2,grade=7}
v.inventory={"electric_blanket","repair_kit"}
capture("en_ending")
capture("en_provinces","provinces")
v.region={ctpv=province,sgg=regions.districts(c,province)[1] or "_all"}
capture("en_nearby","nearby")
v.screen = "leave"
v.inventory = {"rice_cooker","umbrella_stand","reading_magnifier","suit_voucher",
    "earplug_jar","spice_tea_tin","clinic_memo"}
s.page = 2
capture("en_leave_2")
"""


@lru_cache(None)
def font(role, size):
    return ImageFont.truetype(str(ASSETS / ("Room304Pen.ttf" if role=="pen" else "Room304KR.ttf")), size)


@lru_cache(None)
def sprite(name):
    return Image.open(ASSETS / "art" / (name+".png")).convert("RGBA")


def paint(canvas, d):
    x, y, angle = d["x"], d["y"], d["angle"]
    w, h = max(1,round(S*d["w"])), max(1,round(S*d["h"]))
    tint = "#%06x" % d["tint"]
    if d["kind"] == "text":
        face = font(d["font"], h)
        layer = Image.new("RGBA", (w+2*h, 3*h))
        ImageDraw.Draw(layer).text((h,1.5*h),d["text"],font=face,fill=tint,anchor="lm")
        x += math.cos(math.radians(angle))*w/(2*S)
        y += math.sin(math.radians(angle))*w/(2*S)
    elif d["kind"] == "box":
        layer = Image.new("RGBA",(w,h),tint)
    else:
        layer = sprite(d["sprite"]).resize((w,h),Image.Resampling.LANCZOS)
    if d.get("group") == "door":
        x = 1210+(x-1210)*.35
        layer = layer.resize((round(layer.width*.35),layer.height))
    if angle:
        layer = layer.rotate(-angle,Image.Resampling.BICUBIC,expand=True)
    if d["alpha"] < 1:
        layer.putalpha(layer.getchannel("A").point(lambda a: round(a*d["alpha"])))
    canvas.alpha_composite(layer,(round(x*S-layer.width/2),round(y*S-layer.height/2)))


if __name__ == "__main__":
    DEST.mkdir(exist_ok=True)
    views = subprocess.check_output(["pandoc","lua","-"],input=VIEWS.encode(),cwd=ROOT)
    for line in views.splitlines():
        view = json.loads(line)
        frame = Image.new("RGBA",(1280*S,720*S))
        for node in view["nodes"]:
            paint(frame,node)
        frame.convert("RGB").resize((1280,720),Image.Resampling.LANCZOS).save(DEST/(view["name"]+".png"))
        print(view["name"])
