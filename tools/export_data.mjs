import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import reference from "../prototype/engine.js";
import { welfareLink } from "./fetch_kr_welfare.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(join(root, file), "utf8");
const json = file => JSON.parse(read(file).normalize("NFC"));
const stats = ["money", "mental", "grade"];
// Keep the picker usable with older snapshots and provinces with no matching services.
const provinces = [
  "서울특별시", "부산광역시", "대구광역시", "인천광역시", "광주광역시", "대전광역시",
  "울산광역시", "세종특별자치시", "경기도", "강원특별자치도", "충청북도", "충청남도",
  "전북특별자치도", "전라남도", "경상북도", "경상남도", "제주특별자치도"
];
const fields = {
  student: ["name", "profile", "intro"], character: ["name", "desc"],
  item: ["name", "desc", "story"], lesson: ["title", "text"], event: ["title", "text"]
};
const check = (ok, path, value) => {
  if (!ok) throw Error(path + " invalid: " + String(value));
};
const string = (v, path) => check(typeof v === "string" && v.trim(), path, v);
const array = (v, path) => {
  check(Array.isArray(v), path, v);
  for (let i = 0; i < v.length; i++) check(v[i] != null, path + "[" + i + "]", v[i]);
  return v;
};
const record = (v, path) => check(v && typeof v === "object" && !Array.isArray(v), path, v);
const integer = (v, path, lo = 1, hi = Number.MAX_SAFE_INTEGER) =>
  check(Number.isSafeInteger(v) && lo <= v && v <= hi, path, v);

export function loadSource() {
  const window = {};
  vm.runInNewContext(read("prototype/data.js").normalize("NFC"), { window },
    { filename: "prototype/data.js", timeout: 2000, codeGeneration: { strings: false, wasm: false } });
  return structuredClone(window.GAME_DATA);
}

export function validate(d) {
  const ids = {}, flags = new Set(), traits = new Set(), scheduled = new Set();
  for (const [kind, names] of Object.entries(fields)) {
    const group = kind + "s";
    ids[kind] = new Set();
    for (const x of array(d[group], group)) {
      const p = group + "[" + x.id + "]";
      string(x.id, p + ".id");
      check(/^[a-zA-Z0-9_]+$/.test(x.id), p + ".id", x.id);
      check(!ids[kind].has(x.id), p + ".duplicate", x.id);
      ids[kind].add(x.id);
      for (const name of names) string(x[name], p + "." + name);
      if (kind === "student") {
        for (const k of stats) integer(x.start?.[k], p + ".start." + k, 0, 10);
        for (const t of array(x.traits ?? [], p + ".traits")) {
          string(t, p + ".traits");
          string(d.traitNames?.[t], "traitNames." + t);
          traits.add(t);
        }
      }
      if (kind === "event") {
        const choices = array(x.choices, p + ".choices");
        check(choices.length >= 2, p + ".choices", choices.length);
        for (const [i, c] of choices.entries()) {
          const at = p + ".choices[" + i + "].setFlags";
          for (const flag of array(c.setFlags ?? [], at)) {
            string(flag, at);
            flags.add(flag);
          }
        }
      }
      if (kind === "item" && x.resource != null) string(x.resource, p + ".resource");
    }
  }
  check(ids.student.size && ids.event.size, "students/events", "empty");
  check(!ids.event.has("exam"), "events[exam]", "reserved daily card");
  const ref = (set, v, path) => check(set.has(v), path, v);
  function bonds(map, path, bound) {
    if (map == null) return;
    record(map, path);
    for (const [id, value] of Object.entries(map)) {
      ref(ids.character, id, path);
      check(Number.isFinite(value) && (!bound || (value >= -3 && value <= 5)), path + "." + id, value);
    }
  }
  function req(r, path) {
    if (r == null) return;
    record(r, path);
    for (const key of Object.keys(r)) {
      check(["minSem", "maxSem", "trait", "heirloom", "flags", "notFlags", "bondMin", "bondMax"].includes(key),
        path + "." + key, "unknown condition");
    }
    if (r.trait != null) ref(traits, r.trait, path + ".trait");
    if (r.heirloom != null) ref(ids.item, r.heirloom, path + ".heirloom");
    for (const key of ["flags", "notFlags"]) {
      for (const f of array(r[key] ?? [], path + "." + key)) ref(flags, f, path + "." + key);
    }
    integer(r.minSem ?? 1, path + ".minSem", 1, 8);
    integer(r.maxSem ?? 8, path + ".maxSem", r.minSem ?? 1, 8);
    for (const k of ["bondMin", "bondMax"]) bonds(r[k], path + "." + k, true);
  }
  function outcome(o, path) {
    string(o?.result, path + ".result");
    if (o.effects == null) return;
    record(o.effects, path + ".effects");
    for (const key of Object.keys(o.effects)) {
      check(stats.includes(key) || key === "bond", path + ".effects." + key, "unknown effect");
    }
    for (const k of stats) {
      const n = o.effects[k];
      if (n != null) check(Number.isFinite(n), path + ".effects." + k, n);
    }
    bonds(o.effects.bond, path + ".effects.bond", false);
  }
  for (const l of d.lessons) {
    if (l.who != null) ref(ids.character, l.who, "lessons[" + l.id + "].who");
  }
  for (const e of d.events) {
    const p = "events[" + e.id + "]";
    if (e.who != null) ref(ids.character, e.who, p + ".who");
    if (e.arc != null) {
      ref(ids.character, e.arc.char, p + ".arc.char");
      integer(e.arc.stage, p + ".arc.stage");
    }
    if (e.once != null) check(typeof e.once === "boolean", p + ".once", e.once);
    const w = e.weight ?? 10;
    check(Number.isFinite(w) && w >= 0, p + ".weight", w);
    req(e.req, p + ".req");
    const keys = new Set();
    for (const [i, c] of e.choices.entries()) {
      const path = p + ".choices[" + i + "]";
      const key = c.key ?? i + 1;
      if (typeof key === "number") integer(key, path + ".key");
      else string(key, path + ".key");
      check(!keys.has(String(key)), path + ".key", key);
      keys.add(String(key));
      string(c.label, path + ".label");
      if (c.resource != null) string(c.resource, path + ".resource");
      if (c.hint != null) string(c.hint, path + ".hint");
      req(c.req, path + ".req");
      outcome(c, path);
      if (c.gainItem != null) ref(ids.item, c.gainItem, path + ".gainItem");
      for (const k of ["lesson", "lessonMiss"]) if (c[k] != null) ref(ids.lesson, c[k], path + "." + k);
      if (c.chance != null) {
        const n = c.chance.p;
        check(Number.isFinite(n) && n >= 0 && n <= 1, path + ".chance.p", n);
        outcome(c.chance.fail, path + ".chance.fail");
      }
      if (c.schedule != null) {
        ref(ids.event, c.schedule.event, path + ".schedule.event");
        integer(c.schedule.after, path + ".schedule.after");
        scheduled.add(c.schedule.event);
      }
    }
  }
  for (const e of d.events) {
    if (e.weight === 0 && !scheduled.has(e.id)) console.warn("Unscheduled: events[" + e.id + "]");
    if (scheduled.has(e.id)) check(e.weight === 0, "events[" + e.id + "].weight", e.weight);
  }
  const data = reference.prepare(d, message => { throw Error(message); });
  const random = reference.seededRandom(304);
  for (let i = 0; i < 100; i++) {
    const g = new reference.Game(data, random, i % 2 ? [...ids.item] : []);
    while (g.phase !== "ending") {
      if (g.phase === "focus") g.focus(Math.floor(random() * 4));
      if (g.phase === "event") {
        const n = g.choices.length;
        integer(n, "events[" + g.event.id + "].visible", 2, 4);
        g.choose(Math.floor(random() * n));
      }
      if (g.phase === "result") g.next();
    }
  }
}

const quote = s => '"' + s.normalize("NFC").replace(/["\\\x00-\x1f\x7f]/g,
  c => "\\" + String(c.charCodeAt(0)).padStart(3, "0")) + '"';

export function lua(v) {
  if (typeof v === "string") return quote(v);
  if (typeof v === "boolean" || Number.isFinite(v)) return String(v);
  if (Array.isArray(v)) return "{\n" + array(v, "array").map(lua).join(",\n") + "\n}";
  record(v, "Lua value");
  return "{" + Object.keys(v).sort().filter(k => v[k] != null)
    .map(k => "[" + quote(k) + "]=" + lua(v[k])).join(",") + "}";
}

function extract(d, ko) {
  const catalog = {};
  function move(obj, name, prefix) {
    if (obj[name] == null) return;
    const key = prefix + "." + name;
    ko[key] = obj[name].normalize("NFC");
    obj[name + "Key"] = key;
    delete obj[name];
  }
  function result(o, prefix) {
    move(o, "result", prefix);
    const order = Object.keys(o.effects?.bond ?? {});
    if (order.length > 1) o.effects.bondOrder = order;
  }
  for (const [kind, names] of Object.entries(fields)) {
    const group = kind + "s";
    catalog[group] = structuredClone(d[group]);
    for (const x of catalog[group]) {
      const prefix = kind + "." + x.id;
      for (const name of names) move(x, name, prefix);
      if (x.emoji) {
        x.icon = x.id;
        delete x.emoji;
      }
      if (kind !== "event") continue;
      for (const [i, c] of x.choices.entries()) {
        c.key ??= i + 1;
        const path = prefix + ".choice." + c.key;
        move(c, "label", path);
        move(c, "hint", path);
        result(c, path);
        if (c.chance) result(c.chance.fail, path + ".fail");
      }
    }
  }
  return catalog;
}

export function welfareData(input, texts) {
  record(input.categories, "categories");
  string(input.fetchedAt, "fetchedAt");
  const categories = {};
  const display = (key, value) => {
    if (value == null) return "";
    check(typeof value === "string" && !/serviceKey=|apiKeyNm=/i.test(value), key, "bad text");
    // External API text: fold rare punctuation/compat chars to common ones the subset font has
    value = value.normalize("NFKC").replace(/[\u2024\u2027\u30FB\uFF65]/g, "·").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
    // Municipal summaries use symbol-font bullets, including a private-use Wingdings glyph.
    value = value.replace(/[\u2219\u25FE\u274D\uF076]/g, "·");
    texts["welfare." + key] = value;
    return value;
  };
  const link = value => {
    if (!value) return "";
    check(typeof value === "string" && /^https?:\/\/[a-z0-9.-]+(?:[/?#]|$)/i.test(value)
      && !/[\s\\]|serviceKey=|apiKeyNm=/i.test(value), "welfare.link", "unsafe URL");
    return welfareLink(value);
  };
  function services(rows, key, category) {
    return array(rows, key).map((row, i) => {
      const path = key + "." + i + ".";
      string(row.id, path + "id");
      string(row.title, path + "title");
      const cat = category ?? row.category;
      string(cat, path + "category");
      check(/^[a-z][a-z0-9_]*$/.test(cat), path + "category", cat);
      const result = { id: row.id, link: link(row.link), category: cat };
      // Some older national feeds included a municipal example with no region keys.
      if (category && /지자체/.test(row.source ?? "")) result.localOnly = true;
      for (const field of ["title", "summary", "target", "howToApply", "source", "period", "dept"]) {
        if (row[field] != null) result[field] = display(path + field, row[field]);
      }
      return result;
    });
  }
  for (const [cat, rows] of Object.entries(input.categories)) {
    check(/^[a-z][a-z0-9_]*$/.test(cat), "category", cat);
    categories[cat] = services(rows, cat, cat);
  }
  const sources = array(input.sources, "sources").map((s, i) => ({
    name: display(i + ".name", s.name), attribution: display(i + ".attribution", s.attribution), url: link(s.url)
  }));
  const data = { categories, sources, fetchedAt: display("date", input.fetchedAt),
    sample: input.isSample === true || /sample|예시|샘플/i.test(input.fetchedAt) };
  if (input.regions == null && input.local == null) return data;
  const directory = new Map();
  function regionName(value, key) {
    string(value, key);
    const name = display(key, value).trim();
    check(name !== "_all" && name.length <= 40 && !/[\x00-\x1f]/.test(name), key, name);
    return name;
  }
  for (const [i, region] of array(input.regions ?? [], "regions").entries()) {
    const ctpv = regionName(region.ctpv, "regions." + i);
    check(!directory.has(ctpv), "duplicate ctpv", ctpv);
    const names = array(region.sggs, ctpv + ".sggs").map((s, j) => regionName(s, ctpv + ".sggs." + j));
    directory.set(ctpv, new Set(names));
  }
  data.local = Object.create(null);
  record(input.local ?? {}, "local");
  for (const [province, districts] of Object.entries(input.local ?? {})) {
    const ctpv = regionName(province, "local." + province);
    record(districts, "local." + ctpv);
    if (!directory.has(ctpv)) directory.set(ctpv, new Set());
    const grouped = data.local[ctpv] = Object.create(null);
    for (const [district, rows] of Object.entries(districts)) {
      const path = "local." + ctpv + "." + district;
      const sgg = district === "_all" ? district : regionName(district, path);
      if (sgg !== "_all") directory.get(ctpv).add(sgg);
      grouped[sgg] = services(rows, path);
    }
  }
  data.regions = [...directory].map(([ctpv, names]) => ({ ctpv, sggs: [...names] }));
  // The feed can use one shared administrative key for two picker entries.
  const merged = "전남광주통합특별시";
  if (directory.has(merged)) {
    const names = [...directory.get(merged)];
    data.areas = {};
    for (const [name, area, urban] of [["광주광역시", "광주권", true], ["전라남도", "전남권", false]]) {
      const districts = new Set(directory.get(name));
      for (const district of names) {
        if (district.endsWith("구") === urban) districts.add(district);
      }
      data.areas[name] = {
        ctpv: merged, label: display("area." + name, area + " · " + merged),
        sggs: [...districts]
      };
    }
  }
  return data;
}

// Keep the regional tables out of the initial heap. Only the last requested province is cached.
export function welfareModule(data) {
  const { local, ...header } = data;
  if (!local || !Object.keys(local).length) return "return " + lua(data) + "\n";
  const loaders = Object.keys(local).sort().map(name =>
    "[" + quote(name) + "]=function() return " + lua(local[name]) + " end");
  return "local data = " + lua(header) + "\nlocal loaders = {\n" + loaders.join(",\n") + `
}
local current, rows
data["local"] = setmetatable({}, {__index = function(_, name)
    if not loaders[name] then return nil end
    if current ~= name then current, rows = name, loaders[name]() end
    return rows
end})
return data
`;
}

function publish(dir, files) {
  mkdirSync(dir, { recursive: true });
  const temp = name => join(dir, name + "." + process.pid + ".tmp");
  try {
    for (const [name, body] of Object.entries(files)) writeFileSync(temp(name), body, "utf8");
    for (const name of Object.keys(files)) renameSync(temp(name), join(dir, name));
  } finally {
    for (const name of Object.keys(files)) rmSync(temp(name), { force: true });
  }
}

function main() {
  const source = loadSource();
  validate(source);
  const ko = json("locales/ui.ko.json"), en = json("locales/ui.en.json");
  if (existsSync(join(root, "locales/content.en.json"))) Object.assign(en, json("locales/content.en.json"));
  for (const [id, name] of Object.entries(source.traitNames)) ko["trait." + id + ".name"] = name;
  const catalog = extract(source, ko);
  extract({ students: [], characters: [], items: [], lessons: [], events: [reference.SAMPLE.events[2]] }, ko);
  reference.FOCUS.forEach((f, i) => {
    ko["focus." + (i + 1) + ".name"] = f.name;
    ko["focus." + (i + 1) + ".hint"] = f.hint;
  });
  const keys = Object.keys(ko).sort();
  for (const key of keys) string(ko[key], key);
  const tokens = s => (s.match(/\{[a-zA-Z_]\w*\}/g) ?? []).sort().join();
  for (const [key, value] of Object.entries(en)) {
    string(value, key);
    check(Object.hasOwn(ko, key) && tokens(value) === tokens(ko[key]), "en", key);
  }
  catalog.english = keys.every(k => en[k]);
  const texts = { ...ko, ...Object.fromEntries(Object.entries(en).map(([k,v]) => ["en." + k, v])) };
  const files = { "ko.lua": "return " + lua(ko) + "\n", "en.lua": "return " + lua(en) + "\n" };
  catalog.provinces = [...provinces];
  const snapshot = "generated/welfare_kr.json";
  if (existsSync(join(root, snapshot))) {
    const data = welfareData(json(snapshot), texts);
    files["welfare_kr.lua"] = welfareModule(data);
    for (const { ctpv } of data.regions ?? []) {
      const represented = Object.values(data.areas ?? {}).some(area => area.ctpv === ctpv);
      if (!represented && !catalog.provinces.includes(ctpv)) catalog.provinces.push(ctpv);
    }
  }
  catalog.provinces.forEach((name, i) => { texts["province." + i] = name; });
  let body = "local catalog = " + lua(catalog) + "\n";
  if (files["welfare_kr.lua"]) body += 'catalog.welfare = require("generated.welfare_kr")\n';
  files["catalog.lua"] = body + "return catalog\n";
  const dir = join(root, "game/generated");
  publish(dir, files);
  if (!files["welfare_kr.lua"]) rmSync(join(dir, "welfare_kr.lua"), { force: true });
  publish(join(root, "build/export"), {
    "keys.txt": keys.join("\n") + "\n",
    "texts.json": JSON.stringify(texts, Object.keys(texts).sort(), 2) + "\n"
  });
  console.log("Export OK", catalog.events.length, "events,", keys.length, "keys, welfare", !!files["welfare_kr.lua"]);
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
