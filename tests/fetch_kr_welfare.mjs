// Offline regression tests. Never run the live collector or write to the project's snapshots.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  apiEndpoint, fetchTextSafe, publishSnapshot, readRegionalPage, validateLive, verifySnapshot
} from "../tools/fetch_kr_welfare.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const marker = "fixture+secret/304=";
const encoded = encodeURIComponent(marker);
for (const host of ["api.odcloud.kr", "apis.data.go.kr"]) {
  assert.equal(apiEndpoint(`https://${host}/api`, true).hostname, host);
}
for (const bad of ["http://apis.data.go.kr", "https://api.odcloud.kr.example.org",
  "https://example.org@api.odcloud.kr", "https://api.odcloud.kr:8080",
  "https://www.youthcenter.go.kr/go/ythip/getPlcy", "invalid-" + marker]) {
  assert.throws(() => apiEndpoint(bad, true), err =>
    err.message.includes("API") && !err.message.includes(marker));
}
const originalFetch = globalThis.fetch;
let calls = 0;
let redirect;
try {
  globalThis.fetch = async (url, options) => {
    calls++;
    redirect = options.redirect;
    throw new Error("untrusted network message " + url + marker);
  };
  await assert.rejects(fetchTextSafe("https://example.org", "fixture"), /API/);
  assert.equal(calls, 0);
  await assert.rejects(fetchTextSafe("https://apis.data.go.kr/?serviceKey=" + encoded, "fixture"),
    err => err.message.includes("fixture") && !err.message.includes(encoded) && !err.message.includes(marker));
  assert.equal(calls, 1);
  assert.equal(redirect, "error");
} finally {
  globalThis.fetch = originalFetch;
}

function regionalPage(first, count, total, page = 1) {
  const rows = Array.from({ length: count }, (_, i) =>
    `<servList><servId>test${first + i}</servId><servNm>주거 지원</servNm><ctpvNm>서울특별시</ctpvNm></servList>`);
  return `<wantedList><resultCode>00</resultCode><totalCount>${total}</totalCount>` +
    `<pageNo>${page}</pageNo>${rows.join("")}</wantedList>`;
}
const byId = new Map();
const total = readRegionalPage(regionalPage(1, 100, 101), 1, byId);
assert.equal(total, 101);
assert.throws(() => readRegionalPage(regionalPage(101, 1, 102, 2), 2, byId, total));
assert.throws(() => readRegionalPage(regionalPage(1, 1, 101, 2), 2, byId, total));
readRegionalPage(regionalPage(101, 1, 101, 2), 2, byId, total);
assert.equal(byId.size, total);
for (const xml of ["<html>maintenance</html>", regionalPage(1, 0, 0), regionalPage(1, 99, 105),
  regionalPage(1, 1, 1).replace("test1", ""), regionalPage(1, 1, 1).replace("00", marker)]) {
  assert.throws(() => readRegionalPage(xml, 1, new Map()), err => !err.message.includes(marker));
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "room304-welfare-"));
const files = { json: path.join(tmp, "generated/welfare_kr.json"), js: path.join(tmp, "prototype/welfare_kr.js") };
const readPair = () => [files.json, files.js].map(name => fs.readFileSync(name, "utf8"));
try {
  const rows = Array.from({ length: 10 }, (_, i) => ({ id: "fixture" + i, title: "지역" }));
  const categories = ["health_medical", "mental_crisis", "housing_legal", "housing_living",
    "food_daily", "emergency_finance", "academic_scholarship", "career_special_care"];
  const live = {
    fetchedAt: "2026-12-23T08:14:59+09:00", isSample: false,
    categories: Object.fromEntries(categories.map(k => [k, rows.slice(0, 2)])),
    regions: [{ ctpv: "서울특별시", sggs: [] }], local: { 서울특별시: { _all: rows } }
  };
  publishSnapshot(live, [], files);
  verifySnapshot(files);
  const before = readPair();

  // Exercise the actual dry-run entry point in a disposable project copy.
  const script = path.join(tmp, "tools/fetch_kr_welfare.mjs");
  fs.cpSync(path.join(root, "tools/fixtures"), path.join(tmp, "tools/fixtures"), { recursive: true });
  fs.copyFileSync(path.join(root, "tools/fetch_kr_welfare.mjs"), script);
  const dry = spawnSync(process.execPath, [script, "--dry-run"], { encoding: "utf8", cwd: tmp,
    env: { ...process.env, DATA_GO_KR_API_KEY: "", YOUTHCENTER_API_KEY: "", KOSAF_API_URL: "" } });
  assert.equal(dry.status, 0, dry.stderr);
  assert.match(dry.stdout, /"outputs": \[\]/);
  assert.deepEqual(readPair(), before);

  const limited = n => ({ ...live, local: { 서울특별시: { _all: rows.slice(0, n) } } });
  validateLive(limited(7), live);
  assert.throws(() => publishSnapshot(limited(6), [], files), /70%/);
  assert.throws(() => publishSnapshot(limited(0), [], files), /지역/);
  assert.throws(() => publishSnapshot({ ...live, local: { 서울특별시: { _all: null } } }, [], files), /지역/);
  assert.throws(() => publishSnapshot({ ...live, local: {}, regions: [] }, [], files), /지역/);
  assert.throws(() => publishSnapshot({ ...live, isSample: true }, [], files), /실데이터/);
  assert.throws(() => publishSnapshot({ ...live, categories: {} }, [], files), /분류/);
  assert.throws(() => validateLive(live, { ...live, local: { ...live.local, 부산광역시: { _all: [rows[0]] } } }), /70%/);
  for (const [secret, echoed] of [[marker, encoded], [encoded, marker], [marker, marker]]) {
    assert.throws(() => publishSnapshot({ ...live, attributionNotice: echoed }, [secret], files),
      err => err.message.includes("인증") && !err.message.includes(echoed));
  }
  assert.deepEqual(readPair(), before);

  const rename = fs.renameSync;
  try {
    fs.renameSync = (from, to) => {
      if (to === files.js) throw new Error("second rename failed");
      rename(from, to);
    };
    assert.throws(() => publishSnapshot(limited(8), [], files), /second rename failed/);
  } finally {
    fs.renameSync = rename;
  }
  assert.deepEqual(readPair(), before);
  fs.writeFileSync(files.js, before[1].replace("fixture0", "different"));
  assert.throws(() => verifySnapshot(files), /일치/);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log("Offline welfare safeguards OK");
