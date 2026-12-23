"""Deterministic, supersampled cut-paper sprites for the room atlas. Pillow only."""
from math import cos, sin, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFilter, ImageColor

ASSETS = Path(__file__).resolve().parents[1] / "game/assets"
ART = ASSETS / "art"
ART.mkdir(parents=True, exist_ok=True)
S = 3
sprites = []
rng = Random(304)
ink, wall, night, paper, mint = "#2A2724", "#3B4560", "#23304A", "#FAFAF5", "#9DBDB0"
wood, ochre, yellow, corridor = "#8A6A44", "#D2A54E", "#F3DC5C", "#EEF3DF"
shade, brass, leather = "#1D2230", "#E9BB6A", "#784F3D"


def begin(w, h, bg=None):
    global im, draw
    im = Image.new("RGBA", (w*S, h*S), bg)
    draw = ImageDraw.Draw(im)


def xy(points):
    return tuple(round(a*S) for a in points)


def rect(c, x, y, w, h, r=0):
    draw.rounded_rectangle(xy((x, y, x+w, y+h)), r*S, fill=c)


def oval(c, x, y, rx, ry):
    draw.ellipse(xy((x-rx, y-ry, x+rx, y+ry)), fill=c)


def path(c, w, *points):
    draw.line(xy(points), fill=c, width=max(1, round(S*w)), joint="curve")


def poly(c, *points):
    draw.polygon(xy(points), fill=c)


def save(name, image=None):
    if image is None:
        image = im.resize((im.width//S, im.height//S), Image.Resampling.LANCZOS)
    image.save(ART / (name + ".png"), optimize=True)
    sprites.append(name)


def glow(name, rgb, peak):
    image = Image.new("RGBA", (128, 128))
    for y in range(128):
        for x in range(128):
            r = ((x-64)**2 + (y-64)**2) / 4096
            image.putpixel((x, y), (*rgb, int(peak*max(0, 1-r)**3)))
    save(name, image)


def landscape(season):
    begin(276, 186, night)
    for y in range(150):
        a = y / 150
        rect((35+int(a*42), 48+int(a*42), 74+int(a*40)), 0, y, 276, 1)
    if season != "rain":
        for _ in range(42):
            oval("#C4C4B4", rng.randrange(276), rng.randrange(92), .65, .65)
        oval("#6C7180", 213, 41, 19, 19)
        oval("#F6ECCA", 213, 41, 15, 15)
    else:
        for i in range(9):
            oval("#303D54", i*36, rng.randint(-10, 12), 41, 21)
    for j in range(2):
        x = -8
        while x < 276:
            w = rng.randrange(20, 55)
            y = rng.randrange(82, 125) + j*42
            c = ["#303D57", "#1A2236"][j]
            rect(c, x, y, w, 186-y)
            rect(c, x+5, y-5, w/3, 5)
            if x % 2 == 0:
                path(c, 1, x+9, y, x+9, y-20, x+15, y-20)
            for a in range(x+5, x+w-6, 10):
                for b in range(y+8, 180, 16):
                    if rng.random() < .42:
                        rect(rng.choice(["#6A7486", "#EDA954", "#FEE2A2"]), a, b, 5, 7)
            x += w + 2
    path("#172337", 1, 0, 94, 65, 101, 113, 102, 182, 97, 276, 79)
    path("#1C253A", 7, 0, 75, 26, 59, 50, 54, 72, 27)
    for x,y,a,b in [(10,70,11,28),(38,56,31,15),(52,52,99,42),(79,45,93,28),(63,38,62,10)]:
        path("#1C253A", 2, x,y,a,b)
    if season == "snow":
        path(paper, 2, 0,71,25,56,48,51,69,26)
        for _ in range(64):
            r = rng.uniform(.6, 2.2)
            oval(paper, rng.randrange(276), rng.randrange(186), r, r)
    elif season == "rain":
        for _ in range(98):
            x,y = rng.randrange(282), rng.randrange(190)
            path("#8BAAB9", .7, x,y,x-4,y+10)
        for _ in range(28):
            x,y = rng.randrange(275),rng.randrange(186)
            oval("#879EAB",x,y,1.1,2)
            oval(paper,x,y+1,.6,.5)
    else:
        colors = (["#DE98A5","#FFC8C7","#FFDCCE"] if season == "bloom"
                  else ["#CA6935","#E3A748","#A3472B"])
        for i in range(76 if season == "bloom" else 28):
            cx,cy = rng.choice([(11,28),(31,15),(93,37),(64,11),(54,48)])
            x,y = rng.gauss(cx,10),rng.gauss(cy,8)
            oval(rng.choice(colors), x,y,3.4,2.7)
        for i in range(14):
            x,y = rng.randrange(276),rng.randrange(57,186)
            poly(rng.choice(colors),x-3,y+2,x+2,y-2,x+4,y-1,x+1,y+2)
    save(season)


def figure(person):
    # Each outline has its own stance, hairstyle and one identifying accessory.
    begin(144, 388)
    cx,cy = {"tariq":(56,42), "jun":(80,49), "mina":(69,42),
             "sunwoo":(72,33), "jungsoon":(68,74), "mansoo":(53,62)}[person]
    female = person in ("mina", "jungsoon")
    old = person in ("jungsoon", "mansoo")
    width = 48 if old else 39
    waist = 250 if old else 230
    for l,r,dx in [(42,71,-8),(72,103,8)]:
        if person == "jun" and l == 42:
            dx = 24
        poly(shade, l,waist-26,r+2,waist-26,r+dx,368,l+dx+3,372)
        oval(shade, (l+r)/2+dx,373,16,11)
        oval(shade, (l+r)/2+dx+(-7 if l == 42 else 7),379,20,7)
    if female:
        poly(shade, 43,137,97,139,126,282,22,282)
    y = cy + 44
    rect(shade,cx-12,cy+16,26,39)
    oval(shade,cx,cy,24,30)
    oval(shade,cx-20,cy+3,7,8)
    if person == "mina":
        oval(shade,72,46,31,39)
        poly(shade,43,31,99,35,113,112,52,102)
        oval(shade,102,37,12,21)
    elif person == "mansoo":
        oval(shade,cx,cy-17,29,16)
        path(shade,7,cx-39,cy-9,cx+23,cy-14)
    elif person != "sunwoo":
        for i in range(11):
            a = pi*i/10
            oval(shade,cx+21*cos(a),cy-10-17*sin(a),8,10)
    else:
        poly(shade,49,31,43,7,73,1,94,10,97,31,79,19,57,24)
    shoulder = 72-width
    poly(shade, cx-12,y-11, cx+14,y-10,72+width,y+5,115,waist,30,waist,shoulder,y+5)
    oval(shade,70,y+13,width,18)
    path(shade,22,shoulder+5,y+11,20,166,30,233)
    oval(shade,31,236,9,15)
    if person == "tariq":
        path(shade,21,102,y+10,116,142,132,82)
        oval(shade,133,75,8,16)
        poly("#B8413A",32,69,59,77,84,68,90,86,62,99,29,86)
        poly("#B8413A",43,84,58,89,46,153,28,149)
        path("#E09069",2,30,140,47,144)
    else:
        path(shade,23,100,y+11,122,164,112,226)
        oval(shade,112,233,10,16)
    if person == "jun":
        draw.arc(xy((50,17,109,76)),180,360,brass,4*S)
        for x in (51,107):
            rect(brass,x-6,40,13,26,5)
    elif person == "mina":
        path("#CB89A6",6,41,92,105,205)
        rect("#CB89A6",80,188,49,42,8)
        path("#F1BBCE",2,80,202,105,211,128,202)
    elif person == "sunwoo":
        poly("#699DB3",47,114,103,108,112,191,56,198)
        path("#B5D3D7",4,62,114,88,111)
        path(shade,18,23,179,70,161)
    elif person == "jungsoon":
        poly("#789E78",46,132,93,132,100,182,115,251,32,251,43,178)
        path("#789E78",5,46,140,50,112,90,112,93,139)
        rect("#9DBD96",58,186,38,23,3)
    elif person == "mansoo":
        rect("#BD8255",17,233,57,36,4)
        path("#BD8255",4,32,234,32,224,55,224,55,235)
        path("#ECC487",2,18,245,72,245)
    save("person_" + person)


def room():
    glow("glow", (255,212,135), 128)
    begin(230, 48)
    poly((238,243,223,111), 156,0,230,0,195,48,0,48)
    save("spill")
    begin(110,245,corridor)
    for y in range(245):
        v = int(20*y/245)
        rect((238-v,243-v,223-v),0,y,110,1)
    rect("#CFD8C8",0,171,110,47)
    rect("#A4B8AB",0,215,110,4)
    rect("#F8F9E5",0,219,110,26)
    rect("#FFFFFA",13,9,84,5,1)
    rect("#FBFDE9",4,16,102,3)
    save("corridor")
    begin(146,326,mint)
    for x in (2,140):
        rect("#78978B",x,0,3,326)
        rect("#B9D4C6",x+3,0,1,326)
    rect("#86A79A",0,0,146,3)
    rect("#719489",0,320,146,6)
    rect("#6F8C82",48,46,50,28,2)
    rect(paper,48,44,50,28,2)
    rect("#608377",15,170,11,33,5)
    rect("#CBD0C8",14,168,11,33,5)
    rect("#E2E5D5",16,173,27,6,3)
    oval("#747F7B",19,191,2,2)
    for i in range(4):
        rect("#78978B",45,282+i*5,56,2)
        rect("#B6CDC1",45,284+i*5,56,1)
    save("door")
    begin(116,290)
    path("#1F2838",10,22,285,9,162,34,56,80,19)
    path("#738680",3,24,282,12,162,37,58,80,22)
    for x,y in [(9,162),(34,56),(81,20)]:
        oval("#283443",x,y,9,9)
        oval("#CFB988",x,y,4,4)
    poly("#718E81",70,14,93,15,114,53,50,53)
    oval(mint,82,53,32,7)
    oval("#FFE5A1",82,54,28,5)
    oval("#FFEDBD",82,55,11,9)
    oval("#344239",26,284,25,6)
    save("lamp")
    begin(122,58)
    rect("#392D27",0,8,119,50,8)
    rect("#664736",1,7,117,46,7)
    path("#AF835A",1,5,14,5,46,110,46,110,14)
    rect("#50372C",87,18,35,20,5)
    oval(brass,98,28,4,4)
    save("wallet")
    begin(23,32,"#699263")
    rect("#9BBF8A",1,1,20,29)
    oval("#719668",11,12,6,8)
    path("#C5D8A4",1,3,4,19,4)
    save("bill")
    begin(52,35)
    poly("#B5603D",3,4,49,4,43,34,9,34)
    poly("#944C33",3,4,17,4,19,34,9,34)
    rect("#D68955",0,2,52,9,3)
    save("pot")
    begin(21,46)
    path("#719757",2,10,45,10,17)
    oval("#88AC65",10,14,9,14)
    path("#64894B",1.6,10,32,10,6)
    save("leaf")
    begin(76,24)
    oval("#46372D",38,20,36,3)
    rect("#DFC9A5",4,6,68,13,3)
    rect("#F7E6C9",5,7,65,9,3)
    path("#997958",1,12,13,60,13)
    save("pages")
    begin(36,26)
    oval("#3D352D",19,16,9,8)
    oval("#776147",17,12,8,8)
    oval("#D1B27E",15,10,5,5)
    save("pin")
    begin(82,28)
    poly((232,212,170,208),3,1,80,1,78,9,81,15,78,27,2,27,4,21,1,14)
    save("tape")
    begin(112,65)
    for i in range(2):
        draw.rounded_rectangle(xy((2+i*4,2+i*4,109-i*4,62-i*4)),radius=8*S,
                               outline="#C7372F",width=(3-i*2)*S)
    for _ in range(170):
        x,y = rng.randrange(112),rng.randrange(65)
        oval((0,0,0,0),x,y,.8,.8)
    save("seal")
    begin(152,84)
    poly(yellow,0,0,151,0,151,71,137,83,0,83)
    rect("#F7E573",0,0,151,12)
    poly("#C8A548",137,83,137,71,151,71)
    save("sticky")
    # The ragged binding edge distinguishes personal notes without relying on color.
    begin(384,120)
    torn = [v for y in range(119, -1, -1) for v in (3+(y*17%7), y)]
    poly("#E0F1EB",5,0,383,0,383,119,*torn)
    for y in range(8,120,16):
        oval((0,0,0,0),9,y,3,3)
    for y in range(29,120,23):
        path("#A4C9C6",.85,12,y,383,y)
    path("#77A39E",1,18,0,18,119)
    save("notebook")
    begin(106,110)
    for i in range(9):
        rect((20,17,21,11+i*3),10-i,10-i,86+2*i,90+2*i,5)
    save("shadow",im.filter(ImageFilter.GaussianBlur(4*S)).resize((106,110)))
    begin(64,64,"#A88259")
    for i in range(170):
        x, y = rng.randrange(64),rng.randrange(64)
        rect(rng.choice(["#B59065","#936E47","#AC855C"]),x,y,1,1)
    save("cork")
    # Sparse transparent fibers compress well and tile without seams.
    tile = Image.new("RGBA",(160,144))
    for _ in range(5200):
        tile.putpixel((rng.randrange(160),rng.randrange(144)),(82,57,35,rng.choice((7,12,17,24))))
    save("fibers",tile)

def items():
    def tag(name):
        save("item_" + name)

    begin(96,88)
    rect("#BDB6A8",35,17,26,15,6)
    rect("#D2C8B5",10,26,76,60,18)
    rect("#E9E4DA",10,23,76,54,16)
    path("#ACA496",2,10,42,86,42)
    rect("#7B847A",31,50,34,15,4)
    oval(brass,55,57,3,3)
    tag("rice_cooker")
    begin(96,88)
    for i,c in enumerate(["#5E7C6A","#9F7860","#506B8A"]):
        y = i*6 + 2
        x = 9+i*26
        rect(c,x,y,24,86-y,2)
        rect(paper,x+5,y+7,14,29)
        oval(shade,x+12,73,4,4)
    tag("worn_notes")
    begin(96,88)
    poly(yellow,10,24,77,14,86,76,20,87)
    poly("#F7EADA",65,79,79,67,86,76)
    path("#70572E",2,26,45,61,40,54,42,53,59,33,62,35,74)
    path("#70572E",2,61,56,72,53)
    path("#70572E",2,65,49,68,61)
    tag("clinic_memo")
    for name in ("lease_guide", "convenience_card", "suit_voucher"):
        begin(96,88)
        y = 10 if name == "lease_guide" else 36
        rect("#DAB983",12,y+4,75,83-y)
        rect(paper,9,y,75,84-y)
        if name == "suit_voucher":
            poly(night,12,36,34,36,48,59,59,36,84,36,84,83,12,83)
            poly(brass,45,38,51,38,48,54)
            path(brass,2,20,69,75,69)
        else:
            rect(yellow if y == 10 else mint,14,y+11,52,7)
            for j in range(y+8,76,8):
                path("#645E51",1,19,j,69,j)
            if y > 10:
                for x in range(19,70,13):
                    path(wood,1,x,44,x,76)
        tag(name)
    for name,hue in [("spice_tea_tin", "#595565"), ("earplug_jar", "#ACCCC1")]:
        begin(96,88)
        rect(hue,22,27,52,58,9)
        rect("#C3AA7B",25,21,46,10,3)
        rect(paper,22,43,52,28)
        if name == "spice_tea_tin":
            oval("#947440",47,56,10,10)
            path(yellow,2,43,60,51,51)
        else:
            for i in range(3):
                rect("#E38C40",31+12*i,52-i,8,14,4)
        tag(name)
    begin(96,88)
    draw.arc(xy((26,4,70,46)),180,360,leather,4*S)
    rect("#465952",19,27,58,60,6)
    rect("#FFDD81",25,36,46,37,3)
    rect("#FFF6CC",38,39,20,31,4)
    for x in (32,61):
        rect(wood,x,35,3,39)
    tag("camping_lantern")
    begin(96,88)
    draw.ellipse(xy((12,27,47,62)),outline=brass,width=6*S)
    path(brass,8,41,53,79,80)
    path(brass,6,72,76,79,68)
    path(brass,5,62,69,68,61)
    tag("rooftop_key")
    for name,c in [("banchan_box","#B7C8C9"),("repair_kit","#91634C"),("first_aid_pouch","#E8E2DA")]:
        begin(96,88)
        rect(c,6,34,84,52,9)
        rect("#695347",6,40,84,4)
        if name == "banchan_box":
            rect("#798E91",6,27,84,12,4)
            rect("#EFE6DA",24,53,48,20,3)
            path(ink,2,31,64,38,57,39,66,48,61,52,66,65,60)
        elif name == "repair_kit":
            path(leather,6,27,33,29,22,66,22,68,33)
            for x in [20,65]:
                rect(brass,x,38,10,21,2)
        else:
            rect("#548B7C",42,48,12,32)
            rect("#548B7C",32,58,32,12)
        tag(name)
    begin(96,88)
    rect("#53443B",22,31,51,56,5)
    for x,c in [(23,brass),(45,mint)]:
        path(c,4,x-11,14,x-9,6,x,4,x+5,12,x+13,49)
    rect("#786C57",20,39,55,46,4)
    tag("umbrella_stand")
    begin(96,88)
    rect("#AC7E5B",12,28,75,59,6)
    rect("#CE9D77",13,24,74,40,6)
    for y in (29,42,55):
        path("#D7BE9B",4,14,y,85,y)
    for x in (24,42,60,78):
        path("#8A5B48",3,x,25,x,62)
    tag("electric_blanket")
    begin(96,88)
    path(ink,9,47,53,76,82)
    oval("#AABFBC",37,41,25,25)
    draw.ellipse(xy((12,16,62,66)),outline=brass,width=4*S)
    path(paper,3,20,40,24,31,33,26)
    tag("reading_magnifier")


if __name__ == "__main__":
    for season in ("bloom", "rain", "autumn", "snow"):
        landscape(season)
    for actor in ("jun", "tariq", "mina", "sunwoo", "jungsoon", "mansoo"):
        figure(actor)
    room()
    items()
    atlas = "".join(f'images {{ image: "/assets/art/{name}.png" }}\n' for name in sorted(sprites))
    (ASSETS / "room.atlas").write_text(atlas + "extrude_borders: 2\n", encoding="ascii", newline="\n")
    print(len(sprites), "sprites,", sum((ART / (s + ".png")).stat().st_size for s in sprites), "bytes")
