// Run two independent prototype pages against one in-memory localStorage.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = file => readFileSync(new URL("../prototype/" + file, import.meta.url), "utf8");
const data = source("data.js"), engine = source("engine.js");
const files = new Map(), key = "room304.album.v0";
const localStorage = {
  getItem: k => files.get(k) ?? null,
  setItem: (k, v) => files.set(k, String(v)),
  removeItem: k => files.delete(k)
};

function element(tag) {
  return {
    tag, style: {}, children: [],
    append(child) { this.children.push(child); },
    prepend(child) { this.children.unshift(child); },
    replaceChildren() { this.children = []; },
    getBoundingClientRect: () => ({ top: 0 }),
    focus() {}
  };
}
function open() {
  const elements = {};
  const get = id => elements[id] ??= element("div");
  const page = vm.createContext({
    window: {}, localStorage, document: { getElementById: get, createElement: element },
    location: { search: "?seed=3563576360" }, URLSearchParams,
    matchMedia: () => ({ matches: true }), confirm: () => true
  });
  vm.runInContext(data, page);
  vm.runInContext(engine, page);
  return elements;
}
function play(page) {
  function choose(n = 1) {
    const buttons = page.card.children.flatMap(el => [el, ...el.children]).filter(el => el.tag === "button");
    buttons[n - 1].onclick();
  }
  choose();
  choose();
  for (const digit of "12134222311232112212312221224211") {
    if (page.card.className === "panel result") choose();
    choose(Number(digit));
  }
  assert.equal(page.card.className, "panel ending");
  choose();
  assert.equal(page.card.className, "panel leave");
  choose(7);
}
const first = open(), stale = open();
play(first);
const album = files.get(key);
assert.equal(JSON.parse(album)[0].item, "clinic_memo");
play(stale);
assert.match(stale.warning.textContent, /다른 창/);
stale.reset.onclick();
assert.equal(files.get(key), album);
const reloaded = open();
assert.equal(reloaded.albumCount.textContent, 1);
first.reset.onclick();
assert(!files.has(key));
reloaded.reset.onclick();
assert.match(reloaded.warning.textContent, /다른 창/);
const damaged = JSON.parse(album);
damaged[0].ending = "중퇴";
files.set(key, JSON.stringify(damaged));
const protectedPage = open();
assert.match(protectedPage.warning.textContent, /읽지 못/);
play(protectedPage);
assert.equal(files.get(key), JSON.stringify(damaged));
console.log("Prototype storage and seven-item selection OK");
