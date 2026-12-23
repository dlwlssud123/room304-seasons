// Compare the empty-room simulation against the same 16,000 runs from task 31.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const sim = fileURLToPath(new URL("../prototype/sim.js", import.meta.url));
const { runs, carry, totals } = JSON.parse(execFileSync(process.execPath, [sim, "--traits"], { encoding: "utf8" }));
assert.equal(carry, false);
assert.equal(runs, 2000);
assert.equal(new Set(totals.map(row => row.id)).size, 8);
assert.equal(totals.length, 8);
for (const row of totals) {
  assert(row.shown >= 1.8 * runs, `${row.id}: ${row.shown / runs} appearances per run`);
}

const n = runs * totals.length;
const sum = key => totals.reduce((total, row) => total + row[key], 0);
const shown = sum("shown") / n;
const graduates = totals.map(row => row.graduated);
assert(shown >= 2 && shown <= 3, `Mean appearances: ${shown}`);
assert(sum("reached") >= 0.9 * n, `Reach: ${sum("reached") / n}`);
assert(Math.abs(sum("graduated") - 1706) <= 0.02 * n, "Graduation rate moved by over two percentage points");
assert(Math.max(...graduates) - Math.min(...graduates) <= 308 - 134, "Graduation gap widened");
console.log("Trait frequency OK", { shown, reached: sum("reached") / n,
  graduated: sum("graduated") / n, semesters: sum("semesters") / n });
