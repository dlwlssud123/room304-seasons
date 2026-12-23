"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { Game, prepare, seededRandom, STATS, FOCUS, SAMPLE, shelfOf } = require("./engine.js");

function loadData() {
  const file = path.join(__dirname, "data.js");
  if (!fs.existsSync(file) || process.argv.includes("--sample")) return SAMPLE;
  const window = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8"), { window }, { filename: file, timeout: 2000 });
  return window.GAME_DATA;
}

function sampleRun(graduating) {
  const g = new Game(prepare(SAMPLE), seededRandom(123));
  while (g.phase !== "ending") {
    if (g.phase === "focus") g.focus(3);
    if (g.phase === "event") {
      const choices = graduating ? { bakery: 0, lunch: 1, exam: 0 } : { bakery: 1, lunch: 0, exam: 0 };
      g.choose(choices[g.event.id]);
    }
    if (g.phase === "result") g.next();
  }
  assert.equal(g.ending, graduating ? "졸업" : "중퇴");
  if (graduating) {
    assert.equal(g.sem, 8);
    assert.equal(g.turn, 3);
    assert(g.inventory.has("recipe"));
  } else assert(g.causes.includes("money"));
}

function checkRules() {
  sampleRun(true);
  sampleRun(false);
  const data = structuredClone(SAMPLE);
  const [start, later, daily] = data.events;
  start.once = true;
  start.choices[0].setFlags = ["약속"];
  start.choices[0].schedule = { event: later.id, after: 2 };
  later.weight = 0;
  later.req = { flags: ["약속"], bondMin: { dan: 1 }, minSem: 3 };
  daily.weight = 0;
  const g = new Game(prepare(data), seededRandom(42), ["recipe"]);
  for (let sem = 1; sem <= 3; sem++) {
    g.focus(0);
    if (sem === 3) break;
    for (let i = 0; i < 3; i++) {
      assert.notEqual(g.event.id, later.id);
      g.choose(0);
      g.next();
    }
  }
  assert.equal(g.event.id, later.id);
  assert.equal(g.choices.length, 3);
  assert(g.scheduled);
  start.choices[0].chance = { p: 0, fail: { effects: { money: -12, bond: { dan: -9 } }, result: "실패" } };
  const failed = new Game(prepare(data), seededRandom(42));
  failed.focus(0);
  failed.choose(0);
  assert.equal(failed.result, "실패");
  assert.equal(failed.stats.money, 0);
  assert.equal(failed.bond.dan, -3);
  assert.equal(failed.inventory.size + failed.pending.length + failed.flags.size, 0);
  later.who = "없는 인물";
  const warnings = [];
  assert.deepEqual(prepare(data, m => warnings.push(m)).events.map(e => e.id), [daily.id]);
  assert.equal(warnings.length, 2);
}

function checkLessons() {
  const source = structuredClone(SAMPLE);
  source.lessons = ["a", "b", "c", "d", "e"].map(id => ({ id, title: id, text: id, who: "dan" }));
  const [event] = source.events;
  source.events = [event];
  event.arc = { char: "dan", stage: 2 };
  event.req = { heirloom: "recipe" };
  Object.assign(event.choices[0], { req: { heirloom: "recipe" }, lesson: "a", lessonMiss: "b",
    chance: { p: 0, fail: { effects: { money: -10 }, result: "실패" } } });
  const data = prepare(source);
  const album = [{ name: "첫 기증자", item: "recipe" }, { name: "둘째" }, { name: "셋째", item: "recipe" }];
  const shelf = shelfOf(album, data.items);
  const g = new Game(data, seededRandom(10), shelf);
  shelf.clear();
  g.focus(0);
  assert.equal(g.event.arc.stage, 2);
  assert.equal(g.lineage.length, 0);
  g.choose(0);
  assert.equal(g.phase, "ending");
  assert.deepEqual(g.reflections(), { learned: ["a"], missed: ["b"] });
  assert.equal(g.lineage.length, 1);
  assert.equal(g.lineage[0].from, 3);
  assert.equal(g.lineage[0].event, event.id);
  assert.equal(g.lineage[0].name, "셋째");

  delete event.req;
  const ordinary = new Game(prepare(source), seededRandom(10), shelfOf(album, data.items));
  ordinary.focus(0);
  ordinary.choose(1);
  assert.equal(ordinary.lineage.length, 0);
  const user = new Game(prepare(source), seededRandom(10), shelfOf(album, data.items));
  user.focus(0);
  user.choose(0);
  assert.equal(user.lineage.length, 1);

  const study = new Game(prepare(source), seededRandom(10));
  study.focus(0);
  for (const [lesson, lessonMiss] of [["a","b"], ["b","a"], ["b","d"], ["c","e"]]) {
    study.remember({ lesson, lessonMiss });
  }
  assert.deepEqual(study.reflections(), { learned: ["b", "c"], missed: ["e"] });
  assert.deepEqual([...study.learned], ["a", "b", "c"]);
  assert.deepEqual([...study.missed], ["d", "e"]);
}

function checkSupport() {
  const source = structuredClone(SAMPLE);
  source.resources = ["food_support", "academic_support", "peer_support", "emergency_fund", "campus_counseling"]
    .map(id => ({ id, category: id, title: id, what: id, howToFind: id }));
  source.items[0].resource = "food_support";
  source.events[0].choices[0].resource = "academic_support";
  source.events[1].choices[2].resource = "peer_support";
  const g = new Game(prepare(source), seededRandom(0), new Map([["recipe", { name: "선배", generation: 1 }]]));
  g.focus(0);
  assert.equal(g.event.id, "bakery");
  g.choose(0);
  assert.equal(g.help.size, 2);
  g.next();
  if (g.event.id === "exam") { g.choose(0); g.next(); }
  g.stats.mental = 1;
  g.choose(2);
  const { scenes } = g.supportCards();
  assert.equal(scenes.length, 2);
  assert.equal(scenes[0].donor, "선배");
  assert.equal(scenes[1].id, "peer_support");
  for (const [cause, id] of [["money","emergency_fund"], ["mental","campus_counseling"], ["grade","academic_support"]]) {
    g.causes = [cause];
    assert.equal(g.supportCards().extra, id);
  }
}

function simulate(data, runs, seed) {
  const random = seededRandom(seed);
  const causes = new Map();
  let graduated = 0, semesters = 0, fillers = 0, callbacks = 0, empty = 0;
  const heirlooms = new Map();
  const collected = new Set();
  const exposed = new Set();
  let shown = 0, sceneRuns = 0, suggested = 0;
  let learnedRuns = 0, learnedCount = 0, linkedRuns = 0, links = 0;
  const carry = process.argv.includes("--carry");
  for (let i = 0; i < runs; i++) {
    const g = new Game(data, random, heirlooms);
    while (g.phase !== "ending") {
      switch (g.phase) {
        case "focus": g.focus(Math.floor(random() * FOCUS.length)); break;
        case "event":
          if (g.scheduled) callbacks++;
          g.choose(Math.floor(random() * g.choices.length));
          break;
        case "result": g.next(); break;
        default: throw Error(g.phase);
      }
    }
    semesters += g.sem;
    const { scenes, extra } = g.supportCards();
    if (scenes.length || extra) shown++;
    if (scenes.length) sceneRuns++;
    for (const scene of scenes) exposed.add(scene.id);
    if (extra) { exposed.add(extra); suggested++; }
    fillers += g.fillers || 0;
    if (g.learned.size) learnedRuns++;
    learnedCount += g.learned.size;
    for (const id of g.learned) collected.add(id);
    if (g.lineage.length) linkedRuns++;
    links += g.lineage.length;
    if (!g.inventory.size) empty++;
    else if (carry) heirlooms.set(g.pick([...g.inventory]), { generation: i + 1, name: g.student.name });
    if (!g.causes.length) graduated++;
    else {
      const cause = g.causes.map(k => STATS[k]).join("+");
      causes.set(cause, (causes.get(cause) || 0) + 1);
    }
  }
  const drops = runs - graduated;
  console.log(data.sample ? "내장 샘플" : "data.js", "· 학생", data.students.length, "· 사건", data.events.length);
  console.log(runs + "판 · 시드", seed, "· 무작위 선택 ·", carry ? "유산 계승" : "매번 빈 방");
  console.log("평균 생존 학기(종료 학기 포함)", (semesters / runs).toFixed(3));
  console.log("졸업", graduated, "중퇴", drops, "물건 없이 종료", empty);
  for (const [cause, count] of causes) console.log(cause, count, (100 * count / drops).toFixed(1) + "%");
  console.log("예약 사건 발생", callbacks, "빈자리 보충", fillers, "누적 유산", heirlooms.size);
  const rate = (n, total) => total ? (100 * n / total).toFixed(1) + "%" : "해당 없음";
  console.log("교훈 수집률", collected.size + "/" + data.lessons.size, rate(collected.size, data.lessons.size),
    "학습한 판", learnedRuns, rate(learnedRuns, runs), "판당 교훈", (learnedCount / runs).toFixed(3),
    "평균 수집률", rate(learnedCount, runs * data.lessons.size));
  console.log("계보 발생률", linkedRuns + "/" + runs, rate(linkedRuns, runs), "총 사용", links);
  console.log("현실 지원 노출률", shown + "/" + runs, data.resources.size ? rate(shown, runs) : "해당 없음",
    "장면 연결", sceneRuns, "중퇴 추천", suggested + "/" + drops, "노출 종류", exposed.size + "/" + data.resources.size);
  const missing = [...data.lessons.keys()].filter(id => !collected.has(id));
  if (missing.length) console.log("미수집 교훈", missing.join(", "));
}

// Use the same event and input seeds for each student, including after an early exit.
function studentBalance(data) {
  const runs = 2000;
  const carry = process.argv.includes("--carry");
  const totals = data.students.map(student => ({ id: student.id, graduated: 0, semesters: 0, shown: 0, picked: 0, reached: 0, four: 0 }));
  const rooms = data.students.map(student => ({ ...data, students: [student] }));
  const shelf = new Map();
  for (let i = 0; i < runs; i++) {
    for (const [j, room] of rooms.entries()) {
      const seed = Math.imul(i + 1, 2654435761) >>> 0;
      const input = seededRandom(seed ^ 0x304);
      const g = new Game(room, seededRandom(seed), shelf);
      const row = totals[j];
      let shown = 0;
      while (g.phase !== "ending") {
        if (g.phase === "focus") g.focus(Math.floor(input() * FOCUS.length));
        if (g.phase === "event") {
          const index = Math.floor(input() * g.choices.length);
          if (g.choices.some(c => c.req?.trait)) shown++;
          if (g.choices[index].req?.trait) row.picked++;
          if (g.choices.length === 4) row.four++;
          g.choose(index);
        }
        if (g.phase === "result") g.next();
      }
      if (carry && g.inventory.size) {
        shelf.set(g.pick([...g.inventory]), { generation: i * rooms.length + j + 1, name: g.student.name });
      }
      row.shown += shown;
      if (shown) row.reached++;
      if (!g.causes.length) row.graduated++;
      row.semesters += g.sem;
    }
  }
  console.log(JSON.stringify({ runs, carry, totals }));
}

checkRules();
checkLessons();
checkSupport();
if (process.argv.includes("--traits")) studentBalance(prepare(loadData()));
else simulate(prepare(loadData()), 1000, 123);
