import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, openSync, readFileSync, unlinkSync, writeSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import reference from "../prototype/engine.js";

const { Game, prepare, seededRandom } = reference;
const root = fileURLToPath(new URL("../", import.meta.url));
const window = {};
vm.runInNewContext(readFileSync(root + "prototype/data.js", "utf8"), { window }, { timeout: 2000 });
const source = window.GAME_DATA;
const data = prepare(source, message => { throw Error(message); });
assert(!data.sample);

// Test fixture only. One Lua literal per line keeps replay memory bounded.
function literal(value) {
  if (typeof value === "string") {
    return '"' + value.replace(/["\\\x00-\x1f]/g, c =>
      "\\" + String(c.charCodeAt(0)).padStart(3, "0")) + '"';
  }
  if (Array.isArray(value)) return "{" + value.map(literal).join(",") + "}";
  if (typeof value === "object" && value !== null) {
    return "{" + Object.entries(value).filter(([, v]) => v != null)
      .map(([k, v]) => "[" + literal(k) + "]=" + literal(v)).join(",") + "}";
  }
  if (typeof value === "boolean" || Number.isFinite(value)) return String(value);
  throw Error("Unsupported fixture value");
}

function ending(g) {
  if (g.causes.length) return { endingKey: "ui.ending." + g.causes[0] };
  for (const c of data.chars.values()) {
    if (g.line.startsWith(c.name + "의 목소리")) return { endingKey: "ui.ending.friend", friendId: c.id };
  }
  if (g.line.startsWith("졸업장 사이")) return { endingKey: "ui.ending.graduate_grade" };
  if (g.line.startsWith("졸업식 뒤")) return { endingKey: "ui.ending.graduate_money" };
  assert(g.line.startsWith("졸업장을 들고"));
  return { endingKey: "ui.ending.graduate" };
}

const key = (event, c) => c.key ?? event.choices.indexOf(c) + 1;
const set = values => Object.fromEntries([...values].map(id => [id, true]));

function snapshot(g, state, action) {
  const event = g.phase === "event" || g.phase === "result" || (g.phase === "ending" && g.turn > 0);
  const chosen = action?.kind === "choose";
  const changes = chosen || action?.kind === "focus" ? g.changes : [];
  const row = {
    state, phase: g.phase, sem: g.sem, turn: g.turn, studentId: g.student.id,
    stats: { ...g.stats }, bond: { ...g.bond }, changes, flags: set(g.flags),
    inventory: [...g.inventory], pending: [...g.pending], fillers: g.fillers || 0,
    seen: set(g.seen), drawn: set(g.drawn),
    learned: [...g.learned], missed: [...g.missed], causes: g.causes,
    links: g.lineage.map(l => ({
      itemId: l.item, fromGeneration: l.from, fromStudentId: l.name,
      eventId: l.event, semester: l.sem, turn: l.turn
    }))
  };
  if (event) Object.assign(row, { eventId: g.event.id, scheduled: g.scheduled, arc: g.event.arc });
  if (g.phase === "event") {
    row.options = g.choices.map(c => ({key: key(g.event, c), trait: c.req?.trait, heirloom: c.req?.heirloom}));
  }
  if (chosen) {
    const c = g.event.choices[g.choiceIndex - 1];
    row.choiceKey = key(g.event, c);
    row.failed = g.failed;
    row.gainedId = g.gained?.id;
    assert.equal(g.result, (g.failed ? c.chance.fail : c).result);
    row.resultKey = "event." + g.event.id + ".choice." + row.choiceKey +
      (g.failed ? ".fail.result" : ".result");
  }
  if (g.phase === "ending") Object.assign(row, ending(g), { reflections: g.reflections() });
  return row;
}

// Replay the original donor's source keys up to Tariq's farewell. A new
// alternative can change which choice the same fractional input would select.
const clinicDonorKeys = [[2, 2, 2], [3, 2, 1], [2, 1, 1], [1, 1, 2], [2, 2]];

function replay(mode, number, seed, shelf, book) {
  const input = seededRandom(seed ^ 0x97531bdf);
  const random = seededRandom(seed);
  let state;
  const g = new Game(data, () => {
    const n = random();
    state = n * 2 ** 32;
    return n;
  }, shelf);
  const steps = [{ expected: snapshot(g, state) }];
  while (g.phase !== "ending") {
    let action;
    if (g.phase === "focus") {
      action = { kind: "focus", index: Math.floor(input() * 4) + 1 };
      g.focus(action.index - 1);
    } else if (g.phase === "event") {
      const roll = input();
      const fixed = mode === "clinic" && number === 1 ? clinicDonorKeys[g.sem - 1]?.[g.turn] : undefined;
      const index = fixed === undefined ? Math.floor(roll * g.choices.length)
        : g.choices.findIndex(c => key(g.event, c) === fixed);
      assert(index >= 0, `Missing clinic route choice ${fixed} in ${g.event.id}`);
      action = { kind: "choose", key: key(g.event, g.choices[index]) };
      g.choose(index);
    } else {
      assert.equal(g.phase, "result");
      action = { kind: "next" };
      g.next();
    }
    steps.push({ action, expected: snapshot(g, state, action) });
  }
  let itemId = [...g.inventory][Math.floor(input() * g.inventory.size)];
  if (mode === "clinic" && number === 1) {
    assert(steps.some(({ expected: s }) =>
      s.eventId === "ev_tariq_farewell_tea" && s.gainedId === "clinic_memo"));
    assert(g.inventory.has("clinic_memo"));
    itemId = "clinic_memo";
  }
  if (itemId) shelf.set(itemId, { generation: number, name: g.student.id });
  for (const id of g.learned) book.add(id);
  const last = steps.at(-1).expected;
  return {
    mode, number, seed, steps, book: set(book),
    shelf: Object.fromEntries([...shelf].map(([id, donor]) =>
      [id, { generation: donor.generation, studentId: donor.name }])),
    entry: {
      generation: number, studentId: g.student.id, semester: g.sem, itemId,
      endingKey: last.endingKey, friendId: last.friendId, links: last.links, causes: g.causes
    }
  };
}

function generate(fd) {
  const emit = row => writeSync(fd, literal(row) + "\n");
  const catalog = structuredClone(source);
  for (const event of catalog.events) {
    for (const choice of event.choices) {
      for (const fx of [choice.effects, choice.chance?.fail?.effects]) {
        const ids = Object.keys(fx?.bond ?? {});
        if (ids.length > 1) fx.bondOrder = ids;
      }
    }
  }
  emit({ catalog, stats: reference.STATS });
  for (const mode of ["clinic", "empty", "carry"]) {
    const shelf = new Map(), book = new Set();
    const count = mode === "clinic" ? 2 : 1000;
    for (let i = 0; i < count; i++) {
      if (mode === "empty") { shelf.clear(); book.clear(); }
      const seed = mode === "clinic" ? [3428989595, 2175734977][i] : Math.imul(i, 2654435761) >>> 0;
      emit(replay(mode, mode === "empty" ? 1 : i + 1, seed, shelf, book));
    }
  }
}

const path = root + "tests/.parity-" + process.pid + ".lua";
const fd = openSync(path, "wx");
try {
  try { generate(fd); } finally { closeSync(fd); }
  const { status, error } = spawnSync("pandoc", ["lua", "tests/run.lua", path],
    { cwd: root, stdio: "inherit", windowsHide: true });
  if (error) throw error;
  process.exitCode = status ?? 1;
} finally {
  unlinkSync(path);
}
