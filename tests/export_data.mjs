import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import reference from "../prototype/engine.js";
import { loadSource, validate, lua, welfareData, welfareModule } from "../tools/export_data.mjs";

const data = loadSource();
validate(data);
const counts = new Map(data.students.flatMap(s => s.traits.map(t => [t, 0])));
const prepared = reference.prepare(data);
for (const e of data.events) {
  for (const choice of e.choices) {
    const trait = choice.req?.trait;
    if (!trait) continue;
    counts.set(trait, counts.get(trait) + 1);
    assert(choice.label && choice.hint && choice.result && choice.effects);
    if (e.id !== "ev_dawn_convenience") {
      assert([...Object.values(choice.effects), ...Object.values(choice.effects.bond ?? {})]
        .some(delta => typeof delta === "number" && delta < 0), e.id);
    }
  }
  for (const student of [...data.students, reference.SAMPLE.students[0]]) {
    const g = new reference.Game({...prepared, students: [student]}, reference.seededRandom(304), [...prepared.items.keys()]);
    const visible = g.visibleChoices(e);
    const eligible = e.choices.filter(c => g.meets(c.req));
    const ordinary = eligible.filter(c => !c.req?.trait && !c.req?.heirloom).slice(0, 3);
    const extra = eligible.find(c => c.req?.trait) ?? eligible.find(c => c.req?.heirloom);
    assert.deepEqual(visible, eligible.filter(c => ordinary.includes(c) || c === extra), student.id + "/" + e.id);
  }
}
assert.equal(counts.size, 16);
assert(Math.min(...counts.values()) >= 3 && [...counts.values()].reduce((a,b) => a+b) >= 51);
function reject(mutate, expected) {
  const d = structuredClone(data);
  mutate(d);
  assert.throws(() => validate(d), expected);
}
reject(d => delete d.traitNames.night_owl, /traitNames.night_owl/);
reject(d => d.students.push(d.students[0]), /students.*duplicate/);
reject(d => d.students[0].start.money = 11, /start.money/);
reject(d => d.events[0].choices[0].req = { heirloom: "missing" },
  /events\[.*\]\.choices\[0\]\.req.heirloom.*missing/);
reject(d => d.events[0].req = { flags: ["missing"] }, /req.flags.*missing/);
reject(d => d.events[0].weight = -1, /weight/);
reject(d => d.events[0].arc = { char: d.characters[0].id, stage: 0 }, /arc.stage/);
reject(d => d.events[0].choices[0].chance = { p: 2 }, /chance.p/);
reject(d => d.events[0].choices[1].schedule = { event: d.events[1].id, after: 0 }, /schedule.after/);
reject(d => d.events[0].choices[1].effects = { bond: { missing: 1 } }, /effects.bond.*missing/);
reject(d => d.events[0].choices[1].lesson = "missing", /lesson.*missing/);
assert.equal(lua({ nil: null, end: false, a: 0 }), '{["a"]=0,["end"]=false}');
assert.equal(lua('"\n\\'), '"\\034\\010\\092"');
assert.equal(lua("가"), lua("가"));
assert.throws(() => lua([null]), /array/);
assert.throws(() => lua([1, , 2]), /array/);
const row = { id: "item", title: "Example", link: "javascript:alert(1)" };
const snapshot = { fetchedAt: "SAMPLE", sources: [], categories: { test: [row] } };
assert.throws(() => welfareData(snapshot, {}), /unsafe URL/);
row.link = "https://www.bokjiro.go.kr/";
assert(welfareData(snapshot, {}).sample);
assert(!Object.hasOwn(welfareData(snapshot, {}), "local"));
const service = { ...row, category: "health_medical", dept: "보건소", title: "“건강”･의료",
  summary: "\u2219\u25fe\u274d\uf076" };
snapshot.regions = [{ ctpv: "서울특별시", sggs: ["관악구", "중구"] }];
snapshot.local = {
  서울특별시: { _all: [service], 관악구: [{ ...service, id: "district" }] },
  부산광역시: { _all: [{ ...service, id: "other" }] }
};
const texts = {};
const regional = welfareData(snapshot, texts);
assert.deepEqual(regional.regions[1], { ctpv: "부산광역시", sggs: [] });
assert.equal(regional.local.서울특별시._all[0].title, '"건강"·의료');
assert.equal(regional.local.서울특별시._all[0].summary, "····");
for (const value of ["서울특별시", "관악구", "중구", "보건소"]) assert(Object.values(texts).includes(value));
const verify = spawnSync("pandoc", ["lua", "-e", `
  local data = assert(load(io.read("*a"), "snapshot", "t"))()
  local map = data["local"]
  assert(not map["missing"])
  assert(map["서울특별시"]["관악구"][1].id == "district")
  assert(map["부산광역시"]._all[1].id == "other")
  assert(map["서울특별시"]._all[1].dept == "보건소")
`], { input: welfareModule(regional), encoding: "utf8" });
assert.equal(verify.status, 0, verify.stderr);
service.link = "javascript:bad";
assert.throws(() => welfareData(snapshot, {}), /unsafe URL/);
delete service.category;
assert.throws(() => welfareData(snapshot, {}), /category/);
console.log("Exporter validation OK");
