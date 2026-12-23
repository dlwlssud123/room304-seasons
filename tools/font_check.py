"""Subset Room304's print and handwritten fonts, checking the saved cmaps."""
import hashlib
import json
from pathlib import Path
import unicodedata

from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
EXPORT = ROOT / "build/export"
ASSETS = ROOT / "game/assets"
SOURCES = {
    "GowunDodum-Regular.ttf": "a6e457933227483a11758fd0947bc74422a106d46f0bf057fdaa5af94a30067d",
    "NanumPenScript-Regular.ttf": "6f0d1ab29c7894010dc88831fb7a0a51edb79136e450344183de5b1a8b52bd43",
    "NotoSansKR[wght].ttf": "194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252",
}


def source(name):
    path = ROOT / "assets-src/fonts" / name
    if hashlib.sha256(path.read_bytes()).hexdigest() != SOURCES[name]:
        raise SystemExit(f"Unexpected font source: {name}")
    return TTFont(path, recalcTimestamp=False)


def handwritten(key):
    key = key.removeprefix("en.")
    return ((key.startswith("event.") and key.endswith(".label"))
            or (key.startswith("item.") and key.endswith((".name", ".story")))
            or (key.startswith("trait.") and key.endswith(".name"))
            or (key.startswith("focus.") and key.endswith(".name"))
            or key in {"ui.sem", "ui.year", "ui.passStamp", "ui.dropStamp", "ui.unknown"})


def supplement(font, fallback, chars):
    # Decompose components before copying a missing outline across glyph orders.
    assert font["head"].unitsPerEm == fallback["head"].unitsPerEm
    missing = sorted(set(map(ord, chars)) - set(font.getBestCmap()))
    glyphs = fallback.getGlyphSet()
    for cp in missing:
        name = fallback.getBestCmap().get(cp)
        if not name:
            continue
        dest = f"room{cp:04X}"
        outline = DecomposingRecordingPen(glyphs)
        glyphs[name].draw(outline)
        pen = TTGlyphPen(None)
        outline.replay(pen)
        font["glyf"][dest] = pen.glyph()
        font["hmtx"][dest] = fallback["hmtx"][name]
        for table in font["cmap"].tables:
            if table.isUnicode() and (cp <= 65535 or table.format == 12):
                table.cmap[cp] = dest
    return missing


def build(role, filename, family, font, fallback, texts, extra):
    chars = set(extra)
    for text in texts.values():
        chars.update(unicodedata.normalize("NFC", text))
    chars.difference_update("\n\r\t")
    glyphs = "".join(sorted(chars))
    borrowed = supplement(font, fallback, chars)
    options = subset.Options()
    options.drop_tables += ["vhea", "vmtx"]
    options.layout_features = []
    options.name_IDs = ["*"]
    builder = subset.Subsetter(options=options)
    builder.populate(text=glyphs)
    builder.subset(font)
    # Modified fonts have distinct family names. Keep copyright and license records.
    names = font["name"]
    names.names = [r for r in names.names if r.nameID not in (1, 2, 3, 4, 6, 16, 17)]
    for key, value in {1: family, 2: "Regular", 3: family, 4: family, 6: family}.items():
        names.setName(value, key, 3, 1, 0x409)
    output = ASSETS / filename
    temp = output.with_suffix(".ttf.tmp")
    font.save(temp)
    prefix = "" if role == "ui" else "pen_"
    with TTFont(temp) as saved:
        cmap = saved.getBestCmap()
        missing = sorted(chars.difference(map(chr, cmap)))
        if missing:
            for c in missing:
                keys = [k for k, text in texts.items() if c in text]
                print(f"U+{ord(c):04X} {c!a} missing in {', '.join(keys[:5])}")
            raise SystemExit("Missing glyphs. Check build/export/texts.json")
        advances = [f"[{cp}]={saved['hmtx'][name][0]}" for cp, name in sorted(cmap.items())]
        (EXPORT / (prefix + "metrics.lua")).write_text(
            "return {" + ",".join(advances) + "}," + str(saved["head"].unitsPerEm) + "\n",
            encoding="ascii",
        )
    temp.replace(output)
    descriptor = f'''font: "/assets/{filename}"
material: "/builtins/fonts/font-df.material"
size: 32
antialias: 1
output_format: TYPE_DISTANCE_FIELD
vector_font_mode: VECTOR_FONT_MODE_SDF
runtime: false
all_chars: false
cache_width: 1024
cache_height: 1024
characters: {json.dumps(glyphs, ensure_ascii=False)}
'''
    (ASSETS / (role + ".font")).write_text(descriptor, encoding="utf-8", newline="\n")
    (EXPORT / (prefix + "glyphs.txt")).write_text(glyphs, encoding="utf-8")
    hangul = sum(0xAC00 <= ord(c) <= 0xD7A3 for c in glyphs)
    print(role, len(glyphs), "characters,", hangul, "Hangul,", output.stat().st_size,
          "bytes, borrowed", [hex(cp) for cp in borrowed])


def main():
    ASSETS.mkdir(parents=True, exist_ok=True)
    texts = json.loads((EXPORT / "texts.json").read_text(encoding="utf-8"))
    body, pen, noto = SOURCES.keys()
    ascii_print = "".join(map(chr, range(32, 127))) + "·—–’‘“”…"
    build("ui", "Room304KR.ttf", "Room304Print", source(body), source(noto), texts,
          ascii_print)
    notes = {k: v.replace("{n}", "") for k, v in texts.items() if handwritten(k)}
    build("pen", "Room304Pen.ttf", "Room304Notes", source(pen), source(body), notes, ascii_print)


if __name__ == "__main__":
    main()
