"use strict";

const STATS = { money: "생활비", mental: "멘탈", grade: "학점" };
const DROP_LINES = {
  money: "다음 달 방값을 마련하지 못했다. 열쇠를 돌려주고 일자리를 구하러 간다.",
  mental: "오늘은 수업보다 나를 돌보는 일이 먼저다. 짐을 싸고 긴 쉼을 택했다.",
  grade: "학사 경고 끝에 학교를 떠난다. 마지막으로 도서관 책을 반납했다."
};
const GRAD_LINES = {
  grade: "졸업장 사이에 대학원 합격 편지를 끼웠다. 다시 봄이 기다려진다.",
  money: "졸업식 뒤 첫 독립을 시작한다. 이번에는 내 이름으로 계약한 방이다.",
  standard: "졸업장을 들고 돌아본 복도. 팔을 쭉 뻗어 마지막 사진을 남겼다."
};
const FRIEND_LINE = "의 목소리가 졸업식 맨 뒷줄에서도 들린다. “여기 좀 봐!”";
const SUPPORT = {
  money: ["emergency_fund", "food_support", "housing_advice"],
  mental: ["campus_counseling", "crisis_line", "health_clinic", "peer_support"],
  grade: ["academic_support", "peer_support", "campus_counseling"]
};
const FOCUS = [
  { name: "공부", emoji: "📚", hint: "도서관에서 저녁까지", effects: { grade: 2, mental: -1 } },
  { name: "알바", emoji: "☕", hint: "공부할 시간에 추가 근무", effects: { money: 2, grade: -1 } },
  { name: "사람", emoji: "🤝", hint: "이웃에게 먼저 밥 사기", effects: { money: -1, mental: 1 } },
  { name: "회복", emoji: "🌿", hint: "근무를 줄이고 푹 쉬기", effects: { mental: 2, money: -1 } }
];

const SAMPLE = {
  students: [{ id: "bom", name: "유봄", profile: "첫 독립을 시작한 신입생", traits: [],
    start: { money: 6, mental: 6, grade: 6 }, intro: "창문을 열자 빵 굽는 냄새가 올라왔다. 여기라면 잘 지낼 수 있을 것 같다." }],
  characters: [{ id: "dan", name: "단이", emoji: "🧑‍🍳", desc: "아래층 빵집에서 일하는 동기" }],
  items: [{ id: "recipe", name: "식빵 레시피", emoji: "🍞", desc: "밀가루 묻은 쪽지",
    story: "맨 아래에는 ‘두 번째 빵은 옆방에’라고 적혀 있다." }],
  events: [
    { id: "bakery", who: "dan", title: "새벽 다섯 시의 부탁", text: "“오늘 반죽이 좀 많아. 첫 수업 전까지만 도와줄래?”",
      choices: [
        { label: "앞치마를 두른다", effects: { money: 1, mental: -1, bond: { dan: 1 } },
          gainItem: "recipe", result: "“이건 우리 집 비밀인데.” 단이가 접은 종이를 앞치마에 쏙 넣었다." },
        { label: "조금 더 잔다", effects: { mental: 1, bond: { dan: -1 } }, result: "눈을 떠 보니 복도에 고소한 냄새만 남았다." }
      ] },
    { id: "lunch", who: null, title: "빈 냉장고", text: "식당 문이 닫혔다. 냉장고에는 버터 한 조각이 전부다.",
      choices: [
        { label: "따뜻한 국밥을 주문한다", effects: { money: -2, mental: 1 }, result: "김이 모락모락 나는 국물에 어깨가 풀렸다." },
        { label: "연구실 세미나에 가 본다", hint: "간식이 남아 있을지도", effects: { grade: 1 }, result: "낯선 강의 제목 아래 샌드위치가 쌓여 있었다." },
        { label: "선배의 레시피로 빵을 굽는다", req: { heirloom: "recipe" }, effects: { mental: 2 }, result: "옆방에 빵을 건넸더니 버터 대신 딸기잼이 돌아왔다." }
      ] },
    { id: "exam", who: null, title: "창가의 불빛", text: "도서관 마지막 자리가 비었다. 집에 가는 버스도 곧 온다.",
      choices: [
        { label: "버스에 오른다", effects: { mental: 1, grade: -1 }, result: "창에 머리를 기대자 익숙한 골목이 보였다." },
        { label: "책을 한 번 더 펼친다", effects: { grade: 1, mental: -1 }, result: "엉킨 풀이가 한 줄씩 풀렸다." }
      ] }
  ]
};

function seededRandom(seed) {
  let state = Number(seed) >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const keys = object => Object.keys(object || {});
const validId = id => typeof id === "string" && id.trim().length > 0;
const list = value => Array.isArray(value) ? value : [];

function prepare(source, warn = console.warn) {
  const students = list(source?.students).filter(s => validId(s?.id) &&
    keys(STATS).every(k => Number.isFinite(s.start?.[k])));
  const chars = new Map(list(source?.characters).filter(c => validId(c?.id)).map(c => [c.id, c]));
  const items = new Map(list(source?.items).filter(i => validId(i?.id)).map(i => [i.id, i]));
  const resources = new Map(list(source?.resources).filter(r => validId(r?.id) &&
    r.title && r.what && r.howToFind).map(r => [r.id, r]));
  const lessons = new Map();
  for (const lesson of list(source?.lessons)) {
    if (!validId(lesson?.id) || lessons.has(lesson.id) || !lesson.title || !lesson.text ||
        (lesson.who != null && !chars.has(lesson.who))) {
      warn("[304호] 교훈 제외 · " + (lesson?.id || "ID 없음"));
      continue;
    }
    lessons.set(lesson.id, lesson);
  }
  const traits = new Set(students.flatMap(s => list(s.traits)));
  const events = new Map();
  const skip = (id, reason) => warn(`[304호] 사건 제외 · ${id || "ID 없음"} · ${reason}`);
  function checkReq(req = {}) {
    if (req.heirloom != null && !items.has(req.heirloom)) return "유산 " + req.heirloom;
    if (req.trait != null && !traits.has(req.trait)) return "특성 " + req.trait;
    for (const id of [...keys(req.bondMin), ...keys(req.bondMax)]) {
      if (!chars.has(id)) return "인물 " + id;
    }
    if ((req.flags && !Array.isArray(req.flags)) || (req.notFlags && !Array.isArray(req.notFlags))) return "플래그 형식";
  }
  function check(e) {
    if (!validId(e?.id) || events.has(e.id)) return "식별자 누락 또는 중복";
    if (e.who != null && !chars.has(e.who)) return "인물 " + e.who;
    if (e.arc && !chars.has(e.arc.char)) return "서사 인물 " + e.arc.char;
    if (list(e.choices).length < 2) return "선택지 개수";
    if (e.weight != null && (!Number.isFinite(e.weight) || e.weight < 0)) return "가중치";
    const reqError = checkReq(e.req || {});
    if (reqError) return reqError;
    for (const c of e.choices) {
      if (!c?.label) return "선택지 문구";
      for (const id of [c.lesson, c.lessonMiss]) {
        if (source.lessons && id != null && !lessons.has(id)) return "교훈 " + id;
      }
      const error = checkReq(c.req || {});
      if (error) return error;
      for (const fx of [c.effects, c.chance?.fail?.effects]) {
        for (const id of keys(fx?.bond)) if (!chars.has(id)) return "인물 " + id;
        if (keys(STATS).some(k => fx?.[k] != null && !Number.isFinite(fx[k])) ||
            keys(fx?.bond).some(k => !Number.isFinite(fx.bond[k]))) return "효과 수치";
      }
      if (c.gainItem != null && !items.has(c.gainItem)) return "획득 물건 " + c.gainItem;
      if (c.schedule && (!Number.isInteger(c.schedule.after) || c.schedule.after < 1)) return "예약 학기";
      if (c.chance && (!c.chance.fail || !Number.isFinite(c.chance.p) || c.chance.p < 0 || c.chance.p > 1)) return "확률";
    }
  }
  for (const e of list(source?.events)) {
    const reason = check(e);
    if (reason) skip(e?.id, reason);
    else events.set(e.id, e);
  }
  // 예약 대상이 다른 오류로 제외되면 그 사건을 참조하는 쪽도 다시 검사한다.
  let changed;
  do {
    changed = false;
    const flags = new Set([...events.values()].flatMap(e => e.choices.flatMap(c => list(c.setFlags))));
    for (const e of events.values()) {
      const broken = e.choices.find(c => c.schedule && !events.has(c.schedule.event));
      const missing = [e, ...e.choices].flatMap(x => [...list(x.req?.flags), ...list(x.req?.notFlags)])
        .filter(f => !flags.has(f));
      if (broken || missing.length) {
        skip(e.id, broken ? "예약 사건 " + broken.schedule.event : "플래그 " + missing[0]);
        events.delete(e.id);
        changed = true;
      }
    }
  } while (changed);
  if (!students.length || !events.size) {
    if (source) warn("[304호] 사용 가능한 학생 또는 사건이 없어 샘플로 시작합니다.");
    return prepare(SAMPLE, warn);
  }
  return { students, chars, items, lessons, resources, events: [...events.values()], sample: source === SAMPLE };
}

// 같은 물건을 다시 남기면 이후 입주자에게만 새 기증자가 적용된다.
function shelfOf(album, items) {
  const shelf = new Map();
  album.forEach((r, index) => {
    if (items.has(r.item)) shelf.set(r.item, { generation: index + 1, name: r.name, profile: r.profile });
  });
  return shelf;
}

class Game {
  constructor(data, random, heirlooms = []) {
    this.data = data;
    this.random = random;
    this.student = this.pick(data.students);
    this.stats = Object.fromEntries(keys(STATS).map(k => [k, clamp(this.student.start[k], 0, 10)]));
    this.bond = Object.fromEntries([...data.chars.keys()].map(id => [id, 0]));
    this.donors = heirlooms instanceof Map ? new Map(heirlooms) : new Map();
    this.heirlooms = new Set(heirlooms instanceof Map ? this.donors.keys() : heirlooms);
    this.learned = new Set();
    this.missed = new Set();
    this.lineage = [];
    this.help = new Map();
    this.inventory = new Set();
    this.flags = new Set();
    this.seen = new Set();
    this.pending = [];
    this.sem = 1;
    this.turn = 0;
    this.drawn = new Set();
    this.phase = "focus";
    this.checkEnd();
  }

  pick(array) {
    return array[Math.floor(this.random() * array.length)];
  }

  meets(r) {
    return !r || (
      this.sem >= (r.minSem ?? 1) && this.sem <= (r.maxSem ?? 8) &&
      (!r.trait || list(this.student.traits).includes(r.trait)) &&
      (!r.heirloom || this.heirlooms.has(r.heirloom)) &&
      list(r.flags).every(f => this.flags.has(f)) &&
      list(r.notFlags).every(f => !this.flags.has(f)) &&
      keys(r.bondMin).every(id => this.bond[id] >= r.bondMin[id]) &&
      keys(r.bondMax).every(id => this.bond[id] <= r.bondMax[id])
    );
  }

  apply(fx = {}) {
    this.changes = [];
    const change = (target, key, by, label, lo, hi) => {
      const before = target[key];
      target[key] = clamp(before + (by ?? 0), lo, hi);
      const delta = target[key] - before;
      if (delta) this.changes.push({ label, delta });
    };
    for (const key of keys(STATS)) change(this.stats, key, fx[key], STATS[key], 0, 10);
    for (const id of keys(fx.bond)) change(this.bond, id, fx.bond[id], this.data.chars.get(id).name, -3, 5);
  }

  focus(index) {
    if (this.phase !== "focus" || !FOCUS[index]) return;
    const focus = FOCUS[index];
    const fx = { ...focus.effects };
    if (focus.name === "사람" && this.data.chars.size) {
      fx.bond = { [this.pick([...this.data.chars.keys()])]: 1 };
    }
    this.apply(fx);
    this.focusName = focus.name;
    this.focusChanges = this.changes;
    if (!this.checkEnd()) this.draw();
  }

  // Keep source order and original choice keys. A personal option wins a shared special slot.
  visibleChoices(event) {
    const choices = [];
    let special, position;
    for (const c of event.choices) {
      if (!this.meets(c.req)) continue;
      if (c.req?.trait || c.req?.heirloom) {
        if (!special || (c.req.trait && !special.req.trait)) {
          special = c;
          position = choices.length;
        }
      } else if (choices.length < 3) {
        choices.push(c);
      }
    }
    if (special) choices.splice(position, 0, special);
    return choices;
  }

  draw() {
    const eligible = this.data.events.filter(e =>
      (!e.once || !this.seen.has(e.id)) && this.meets(e.req) &&
      this.visibleChoices(e).length >= 2);
    const due = this.pending.find(p => p.sem <= this.sem && eligible.some(e => e.id === p.id));
    let event;
    if (due) {
      event = eligible.find(e => e.id === due.id);
      this.pending.splice(this.pending.indexOf(due), 1);
    } else {
      const pool = eligible.filter(e => (e.weight ?? 10) > 0 && !this.drawn.has(e.id) &&
        !this.pending.some(p => p.id === e.id));
      let roll = this.random() * pool.reduce((sum, e) => sum + (e.weight ?? 10), 0);
      event = pool.find(e => (roll -= e.weight ?? 10) < 0);
    }
    // 조건에 맞는 사건이 부족해도 기존 인물이나 유산을 참조하지 않는 일상으로 채운다.
    if (!event) {
      event = SAMPLE.events[2];
      this.fillers = (this.fillers || 0) + 1;
    } else {
      this.seen.add(event.id);
      this.drawn.add(event.id);
    }
    this.event = event;
    this.scheduled = !!due;
    this.choices = this.visibleChoices(event);
    this.phase = "event";
  }

  remember(choice) {
    const { lessons, items } = this.data;
    if (lessons.has(choice.lesson)) {
      this.learned.add(choice.lesson);
      this.missed.delete(choice.lesson);
    }
    if (lessons.has(choice.lessonMiss) && !this.learned.has(choice.lessonMiss)) {
      this.missed.add(choice.lessonMiss);
    }
    const used = new Set([this.event.req?.heirloom, choice.req?.heirloom]);
    for (const item of used) {
      if (!item || !this.heirlooms.has(item)) continue;
      const donor = this.donors.get(item);
      this.lineage.push({
        item, itemName: items.get(item).name, from: donor?.generation, name: donor?.name,
        event: this.event.id, title: this.event.title, sem: this.sem, turn: this.turn + 1
      });
    }
  }

  reflections() {
    return { learned: [...this.learned].slice(-2), missed: [...this.missed].slice(-1) };
  }

  rememberHelp(choice, before, firstLink) {
    if (!this.data.resources.size) return;
    // 위태로운 지표가 실제로 회복된 순간을 먼저 보여 준다. 동점이면 처음 장면을 남긴다.
    const urgent = keys(STATS).filter(k => before[k] <= 2);
    const risk = urgent.some(k => this.stats[k] > before[k]) ? 20 : urgent.length ? 10 : 0;
    const note = (id, priority, item, donor) => {
      if (!this.data.resources.has(id)) return;
      const score = risk + priority;
      if (this.help.has(id) && this.help.get(id).score >= score) return;
      this.help.set(id, { id, score, item, donor, event: this.event.id, title: this.event.title, sem: this.sem });
    };
    for (const link of this.lineage.slice(firstLink)) {
      note(this.data.items.get(link.item).resource, 3, link.itemName, link.name);
    }
    note(choice.resource, 2);
    if (this.gained) note(this.gained.resource, 1, this.gained.name);
  }

  supportCards() {
    const scenes = [...this.help.values()].sort((a, b) => b.score - a.score).slice(0, 2);
    const options = this.causes.flatMap(cause => SUPPORT[cause].flatMap(category =>
      [...this.data.resources.values()].filter(r => r.category === category)));
    const extra = options.find(r => !scenes.some(s => s.id === r.id)) || options[0];
    return { scenes, extra: extra?.id };
  }

  choose(index) {
    if (this.phase !== "event" || !this.choices[index]) return;
    const c = this.choices[index];
    const before = { ...this.stats };
    const firstLink = this.lineage.length;
    this.choiceIndex = this.event.choices.indexOf(c) + 1;
    // 교훈과 유산 사용은 선택 자체에 따르므로 확률 실패나 즉시 중퇴 때도 남긴다.
    this.remember(c);
    const failed = c.chance && this.random() >= c.chance.p;
    this.failed = !!failed;
    const outcome = failed ? c.chance.fail : c;
    this.apply(outcome.effects || {});
    this.result = outcome.result;
    this.gained = null;
    if (!failed) {
      for (const f of list(c.setFlags)) this.flags.add(f);
      if (c.gainItem && !this.inventory.has(c.gainItem)) {
        this.inventory.add(c.gainItem);
        this.gained = this.data.items.get(c.gainItem);
      }
      if (c.schedule) this.pending.push({ sem: this.sem + c.schedule.after, id: c.schedule.event });
    }
    this.rememberHelp(c, before, firstLink);
    this.turn++;
    this.phase = "result";
    this.checkEnd();
  }

  next() {
    if (this.phase !== "result") return;
    if (this.turn < 3) return this.draw();
    this.sem++;
    this.turn = 0;
    this.drawn.clear();
    this.phase = "focus";
  }

  checkEnd() {
    this.causes = keys(STATS).filter(k => this.stats[k] === 0);
    if (!this.causes.length && !(this.sem === 8 && this.turn === 3)) return false;
    this.phase = "ending";
    this.ending = this.causes.length ? "중퇴" : "졸업";
    const friend = keys(this.bond).sort((a, b) => this.bond[b] - this.bond[a])[0];
    if (this.causes.length) this.line = DROP_LINES[this.causes[0]];
    else if (friend && this.bond[friend] >= 4) this.line = this.data.chars.get(friend).name + FRIEND_LINE;
    else if (this.stats.grade >= 8) this.line = GRAD_LINES.grade;
    else if (this.stats.money >= 8) this.line = GRAD_LINES.money;
    else this.line = GRAD_LINES.standard;
    return true;
  }
}

// Prototype v0 stored the ending text itself rather than a translation key.
function validRecord(r) {
  if (!validId(r?.name) || !Number.isInteger(r.sem) || r.sem < 1 || r.sem > 8 || !validId(r.line)) return false;
  if (r.ending === "중퇴") return Object.values(DROP_LINES).includes(r.line);
  return r.ending === "졸업" && r.sem === 8 && (Object.values(GRAD_LINES).includes(r.line) ||
    (r.line.endsWith(FRIEND_LINE) && validId(r.line.slice(0, -FRIEND_LINE.length))));
}

function mount() {
  const data = prepare(window.GAME_DATA);
  const seed = new URLSearchParams(location.search).get("seed");
  const random = seed !== null && /^-?\d+$/.test(seed) ? seededRandom(seed) : Math.random;
  const $ = id => document.getElementById(id);
  const KEY = data.sample ? "room304.sample.v0" : "room304.album.v0";
  const supportMode = data.resources.size > 0;
  const library = supportMode ? data.resources : data.lessons;
  const BOOK = KEY + (supportMode ? ".resources" : ".lessons");
  let album = [];
  const collected = new Set();
  let game;
  let page = "welcome";
  const revision = KEY + ".revision";
  const snapshot = () => [KEY, BOOK, revision].map(key => localStorage.getItem(key));
  let previous, unreadable = false;
  try {
    previous = snapshot();
    const rows = JSON.parse(previous[0] ?? "[]");
    if (!Array.isArray(rows) || !rows.every(validRecord)) throw Error("Invalid album");
    album = rows;
    for (const id of list(JSON.parse(previous[1]))) {
      if (validId(id)) collected.add(id);
    }
  } catch {
    unreadable = true;
    $("warning").textContent = "기록을 읽지 못했어요. 이 창에서는 계속 플레이할 수 있어요.";
  }
  function save(bookOnly = false, reset = false) {
    if (unreadable && !reset) return;
    try {
      if (!previous || snapshot().some((value, i) => value !== previous[i])) {
        $("warning").textContent = "다른 창에서 기록이 바뀌어 저장을 멈췄어요. 새로고침해 주세요.";
        return;
      }
      if (!bookOnly) {
        if (album.length) localStorage.setItem(KEY, JSON.stringify(album));
        else {
          localStorage.removeItem(KEY);
          localStorage.removeItem(KEY + ".lessons");
          localStorage.removeItem(KEY + ".resources");
        }
      }
      if (collected.size) localStorage.setItem(BOOK, JSON.stringify([...collected]));
      else localStorage.removeItem(BOOK);
      localStorage.setItem(revision, String(Number(previous[2] || 0) + 1));
      previous = snapshot();
      unreadable = false;
      $("warning").textContent = "";
    } catch {
      $("warning").textContent = "저장이 차단되어 이 창에서만 기록이 유지돼요.";
    }
  }
  function add(parent, tag, text, css = "") {
    const el = document.createElement(tag);
    el.className = css;
    el.textContent = text;
    parent.append(el);
    return el;
  }
  function button(parent, text, run, css = "", hint = "") {
    const b = add(parent, "button", text, css);
    if (hint) add(b, "small", hint);
    b.onclick = run;
    return b;
  }
  function dialog(title) {
    $("dialogTitle").textContent = title;
    $("detail").replaceChildren();
    $("popup").showModal();
    return $("detail");
  }
  function openAlbum() {
    const body = dialog("역대 입주자 앨범");
    if (!album.length) add(body, "p", "아직 빈 앨범이에요. 첫 입주자의 이야기를 기다려요.");
    for (let i = album.length - 1; i >= 0; i--) {
      const r = album[i];
      const entry = add(body, "article", "");
      add(entry, "strong", (i + 1) + "대 " + r.name + " · " + r.sem + "학기 " + r.ending);
      add(entry, "small", r.profile);
      add(entry, "p", r.line);
      add(entry, "span", r.itemName || "남긴 물건 없음", "tag");
      const links = list(r.lineage).filter(link => link?.name && link.from && link.title);
      if (links.length) add(entry, "h3", "도움의 계보", "chainTitle");
      for (const link of links) {
        const note = add(entry, "div", "", "note");
        add(note, "b", link.name + "(" + link.from + "대)의 " + link.itemName);
        add(note, "div", "→ " + r.name + "(" + (i + 1) + "대) · " + link.sem + "학기 「" + link.title + "」에서 사용");
      }
    }
  }
  function lessonCard(parent, id, missed = false) {
    const lesson = data.lessons.get(id);
    const who = data.chars.get(lesson.who);
    const note = add(parent, "div", "", missed ? "note missed" : "note");
    add(note, "b", (who ? who.emoji + " " + who.name + " · " : "") + lesson.title);
    add(note, "div", lesson.text);
  }
  function bookIds() {
    return [...library.keys()].filter(id => collected.has(id));
  }
  function resourceCard(parent, id, scene) {
    const resource = data.resources.get(id);
    const note = add(parent, "div", "", "note resource");
    if (scene) {
      const object = scene.donor ? scene.donor + "의 " + scene.item : scene.item;
      add(note, "small", scene.sem + "학기 「" + scene.title + "」" + (object ? " · " + object : ""));
    }
    add(note, "b", resource.title);
    add(note, "div", resource.what);
    if (parent === $("detail") && resource.whenToUse) add(note, "small", resource.whenToUse);
    add(note, "div", resource.howToFind, "find");
  }
  const bookTitle = supportMode ? "현실 지원 수첩" : "교훈 도감";
  $("book").hidden = !library.size;
  $("bookTitle").textContent = bookTitle;
  $("reset").textContent = supportMode ? "앨범·방·수첩 초기화" : "앨범·방·도감 초기화";
  $("book").onclick = () => {
    const ids = bookIds();
    const body = dialog(bookTitle + " · " + ids.length + " / " + library.size);
    if (!ids.length) add(body, "p", supportMode ? "퇴실할 때 만난 지원 정보를 여기에 모아 둬요." : "한 사람의 이야기가 끝나면 배운 것들이 여기에 남아요.");
    for (const id of ids) {
      if (supportMode) resourceCard(body, id);
      else lessonCard(body, id);
    }
  };
  $("album").onclick = openAlbum;
  $("reset").onclick = () => {
    if (!confirm("방에 남긴 물건과 앨범, " + bookTitle + " 기록을 모두 지울까요? 진행 중인 입주자도 초기화됩니다.")) return;
    album = [];
    collected.clear();
    save(false, true);
    game = null;
    show("welcome");
  };
  $("close").onclick = () => $("popup").close();

  const objects = () => shelfOf(album, data.items);
  function sidebars() {
    $("albumCount").textContent = album.length;
    $("bookCount").textContent = bookIds().length + " / " + library.size;
    $("shelf").replaceChildren();
    const stored = objects();
    $("count").textContent = stored.size + "개";
    if (!stored.size) add($("shelf"), "small", "아직 비어 있는 선반");
    for (const [id, r] of stored) {
      const item = data.items.get(id);
      button($("shelf"), item.emoji, () => {
        const body = dialog(item.emoji + " " + item.name);
        add(body, "small", r.generation + "대 " + r.name + " · " + r.profile);
        add(body, "p", item.desc);
        add(body, "blockquote", item.story);
      }, "object", item.name);
    }
    $("friends").replaceChildren();
    for (const c of data.chars.values()) {
      const line = add($("friends"), "div", "", "person");
      add(line, "span", c.emoji, "face");
      const label = add(line, "div", "");
      add(label, "b", c.name);
      const n = game?.bond[c.id] || 0;
      const relation = n >= 4 ? "각별한 사이" : n > 0 ? "가까운 사이" : n < 0 ? "서먹한 사이" : "알아가는 중";
      add(label, "small", game ? relation : c.desc?.split(". ")[0]);
      if (game) add(line, "b", (n > 0 ? "+" : "") + n, n < 0 ? "loss" : "up");
      line.title = c.desc;
    }
    $("bag").replaceChildren();
    if (game?.inventory.size) {
      for (const id of game.inventory) {
        const item = data.items.get(id);
        const el = add($("bag"), "span", item.emoji + " " + item.name, "tag");
        el.title = item.desc;
      }
    } else add($("bag"), "small", "이번 학창 시절에 얻은 물건이 여기에 모여요.");
  }

  function hud() {
    $("name").textContent = game ? game.student.name : "입주자 모집 중";
    $("profile").textContent = game ? game.student.profile : "첫 학기를 기다리고 있어요";
    $("semester").textContent = game ? game.sem + " / 8학기" : "입주 전";
    $("bars").replaceChildren();
    for (const k of keys(STATS)) {
      const value = game?.stats[k];
      const meter = add($("bars"), "div", "", k);
      const label = add(meter, "div", STATS[k], "row");
      add(label, "b", game ? value + " / 10" : "—", value <= 2 ? "loss" : "");
      const track = add(meter, "div", "", "track");
      add(track, "span", "").style.width = (value || 0) * 10 + "%";
    }
  }

  const card = $("card");
  function changes(deltas) {
    const row = add(card, "div", "", "deltas");
    for (const { label, delta } of deltas) {
      add(row, "span", label + (delta > 0 ? " ▲" : " ▼") + Math.abs(delta), delta > 0 ? "up" : "loss");
    }
  }
  function welcome() {
    add(card, "div", "✉", "letter");
    add(card, "div", "기숙사 입주 안내", "eyebrow");
    add(card, "h2", album.length ? "또 한 번, 봄이 왔다." : "304호에 오신 걸 환영해요.");
    add(card, "p", "여덟 학기 동안 이 방에서 살게 됩니다.\n누구를 만날지, 무엇을 남길지는 아직 몰라요.");
    add(card, "p", "생활비, 멘탈, 학점 중 하나라도 바닥나면 학교를 떠나야 해요. 그때도 다음 사람을 위해 물건 하나를 남길 수 있어요.", "tip");
    button(card, "새 입주자 맞이하기", start, "primary");
  }
  function start() {
    game = new Game(data, random, objects());
    show("student");
  }
  function show(view) {
    page = view;
    if (view === "ending") {
      if (supportMode) {
        const { scenes, extra } = game.supportCards();
        for (const scene of scenes) collected.add(scene.id);
        if (extra) collected.add(extra);
      } else for (const id of game.learned) collected.add(id);
      save(true);
    }
    hud();
    sidebars();
    card.className = "panel " + view;
    card.replaceChildren();
    const s = game?.student;
    const sem = game && (game.sem + "학기 · " + (game.sem % 2 ? "봄" : "가을"));
    if (view === "welcome") welcome();
    if (view === "student") {
      add(card, "div", "입주자가 정해졌어요", "eyebrow");
      const id = add(card, "div", "", "idcard");
      add(id, "b", "학 생 증", "eyebrow");
      add(id, "span", "🎓", "portrait");
      add(id, "h2", s.name);
      add(id, "p", s.profile);
      add(id, "small", "기숙사  ·  304호");
      add(card, "blockquote", s.intro);
      button(card, "방으로 들어가기", () => show(game.phase), "primary");
    }
    if (view === "focus") {
      add(card, "div", sem, "eyebrow");
      add(card, "h2", "이번 학기, 어디에 마음을 쓸까?");
      add(card, "p", "초점을 정하면 이번 학기의 세 가지 이야기가 시작돼요.");
      const grid = add(card, "div", "", "grid");
      FOCUS.forEach((f, i) => button(grid, f.emoji + "  " + f.name, () => {
        game.focus(i);
        show(game.phase);
      }, "choice", f.hint));
    }
    if (view === "event" || view === "result") {
      const e = game.event;
      const c = data.chars.get(e.who);
      const index = game.turn + (view === "event" ? 1 : 0);
      add(card, "div", sem + "　 이야기 " + index + " / 3" + (game.scheduled ? "　 지난 선택의 여파" : ""), "eyebrow");
      if (index === 1 && view === "event") {
        add(card, "small", "이번 학기의 초점 · " + game.focusName);
        changes(game.focusChanges);
      }
      add(card, "h2", e.title);
      const speaker = add(card, "div", "", "speaker");
      add(speaker, "span", c?.emoji || "🏫", "face");
      const info = add(speaker, "div", "");
      add(info, "b", c?.name || "교정에서");
      if (c) add(info, "small", c.desc?.split(". ")[0]);
      if (Number.isInteger(e.arc?.stage)) {
        add(speaker, "span", data.chars.get(e.arc.char).name + " · " + e.arc.stage + "장", "tag arc");
      }
      if (view === "event") {
        add(card, "blockquote", e.text);
        game.choices.forEach((choice, i) => {
          const heir = data.items.get(choice.req?.heirloom);
          const hint = [heir && (heir.emoji + " " + heir.name), choice.hint].filter(Boolean).join(" · ");
          const tag = window.GAME_DATA?.traitNames?.[choice.req?.trait];
          const b = button(card, choice.label, () => { game.choose(i); show(game.phase); }, tag ? "choice personal" : "choice", hint);
          if (tag) b.prepend(add(b, "span", tag, "trait"));
        });
      } else {
        result();
        button(card, "다음", () => { game.next(); show(game.phase); }, "primary");
      }
    }
    if (view === "ending") {
      add(card, "div", sem + " · " + game.ending, "eyebrow");
      if (game.turn) result();
      else if (game.focusName) changes(game.changes);
      add(card, "h2", game.ending === "졸업" ? "여덟 학기를 마쳤다." : "304호를 떠나는 날");
      add(card, "p", game.line);
      if (game.causes.length) add(card, "small", "중퇴 사유 · " + game.causes.map(k => STATS[k]).join(", "));
      add(card, "p", s.name + "의 기록 · 이야기 " + ((game.sem - 1) * 3 + game.turn) + "개 · 모은 물건 " + game.inventory.size + "개", "tip");
      if (supportMode) {
        const { scenes, extra } = game.supportCards();
        if (scenes.length) add(card, "h3", "이번 삶을 버티게 한 것은 현실에도 있어요");
        for (const scene of scenes) resourceCard(card, scene.id, scene);
        if (extra) {
          add(card, "h3", "이때 쓸 수 있었던 도움");
          resourceCard(card, extra);
        }
      } else {
        const { learned, missed } = game.reflections();
        if (learned.length) add(card, "h3", "이번 삶에서 배운 것");
        for (const id of learned) lessonCard(card, id);
        if (missed.length) add(card, "h3", "그때 몰랐던 것");
        for (const id of missed) lessonCard(card, id, true);
      }
      button(card, game.inventory.size ? "남길 물건 고르기" : "물건 없이 앨범에 기록하기",
        () => game.inventory.size ? show("leave") : record(), "primary");
    }
    if (view === "leave") {
      add(card, "div", "304호 · 퇴실", "eyebrow");
      add(card, "h2", "다음 사람에게 남길 물건은?");
      add(card, "p", "하나를 골라 선반에 두면 다음 입주자의 이야기가 달라져요.");
      for (const id of game.inventory) {
        const item = data.items.get(id);
        button(card, item.emoji + " " + item.name, () => record(item), "choice", item.story);
      }
    }
    if (view === "saved") {
      const r = album[album.length - 1];
      add(card, "div", "입주자 앨범 · " + album.length + "번째 기록", "eyebrow");
      add(card, "h2", r.name + " · " + r.ending);
      add(card, "p", r.line);
      if (r.item) add(card, "blockquote", r.itemName + "\n" + data.items.get(r.item).story);
      button(card, "역대 입주자 앨범 보기", openAlbum, "choice");
      button(card, "새 입주자 맞이하기", start, "primary");
    }
    if (card.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }],
        view === "focus" ? 520 : 200);
    }
    if (view !== "welcome") card.focus({ preventScroll: true });
  }
  function result() {
    add(card, "blockquote", game.result);
    changes(game.changes);
    if (game.gained) add(card, "p", game.gained.emoji + " " + game.gained.name + " 획득 · " + game.gained.desc, "tip");
  }
  function record(item) {
    if (page !== "leave" && page !== "ending") return;
    album.push({ name: game.student.name, profile: game.student.profile, sem: game.sem,
      ending: game.ending, line: game.line, item: item?.id, itemName: item && (item.emoji + " " + item.name),
      lineage: game.lineage });
    save();
    show("saved");
  }
  if (data.sample) $("mode").textContent = "샘플 이야기";
  show("welcome");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { Game, prepare, seededRandom, STATS, FOCUS, SAMPLE, shelfOf };
} else {
  mount();
}
