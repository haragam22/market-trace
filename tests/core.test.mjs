import test from "node:test";
import assert from "node:assert/strict";
import { observations, totals, ratio } from "../src/metrics.ts";
import {
  simulate,
  verify,
  optimize,
  baseline,
  defaults as s,
  upper,
} from "../src/engine.ts";
const date = "2026-12-12",
  rows = observations(date);
test("observed outcomes, weighted coverage and source cutoff", () => {
  assert.deepEqual(
    rows.map((r) => r.retained),
    [320, 665, null],
  );
  assert.equal(totals(rows).cost, 80000 / 985);
  assert.equal(totals(rows).rate, 115 / 1100);
  assert.equal(observations("2026-12-15")[2].retained, 304);
  assert.equal(observations("2026-12-08")[1].retained, null);
  assert.equal(ratio(0, 0), null);
});
test("rollout checks, budget boundaries and reserve", () => {
  for (const budget of [0, 999, 15432, 100000]) {
    const p = { ...s, budget },
      a = optimize(rows, p, date),
      r = simulate(rows, a, p);
    assert.equal(a[0] + a[2], 0);
    assert.ok(a[1] <= Math.min(65000, budget));
    if (budget === 100000) assert.equal(a[1], 65000);
    if (budget === 999) assert.equal(a[1], 0);
    assert.equal(r.reserve, budget - a[1]);
    assert.ok(verify(rows, a, p, r, date).every((c) => c.passed));
  }
});
test("pending and unsafe baselines", () => {
  const a = baseline("equal", rows, s);
  assert.equal(simulate(rows, a, s).p50, null);
  const b = baseline("ctr", rows, s);
  assert.ok(
    !verify(rows, b, s, simulate(rows, b, s), date).every((c) => c.passed),
  );
  assert.ok(upper(rows[0]) > 0.08);
});
test("reproducible conditional estimates and stress response", () => {
  const a = [0, 65000, 0],
    r = simulate(rows, a, s);
  assert.deepEqual(r, simulate(rows, a, s));
  assert.ok(r.p10 <= r.p50 && r.p50 <= r.p90);
  assert.ok(simulate(rows, a, { ...s, shock: 0.2 }).expected < r.expected);
  assert.ok(simulate(rows, a, { ...s, inventory: 30 }).p90 <= 30);
});
test("unsupported rollout reserves all capital", () => {
  for (const rr of [
    rows.map((r) => ({ ...r, eligible: false })),
    rows.map((r) => ({ ...r, cap: 0 })),
    observations("2026-12-08"),
  ])
    assert.deepEqual(optimize(rr, s, date), [0, 0, 0]);
  assert.deepEqual(optimize(rows, { ...s, limit: 0.01 }, date), [0, 0, 0]);
});

test("fixture validation rejects duplicate deliveries, invalid counts and broken joins", async () => {
  const { data } = await import("../src/metrics.ts");
  const { validate } = await import("../src/validate.ts");
  for (const damage of [
    (d) => (d.ads[0].clicks = -1),
    (d) => (d.ads[1].delivery = d.ads[0].delivery),
    (d) => (d.reports[0].delivery = "missing"),
  ]) {
    const copy = structuredClone(data);
    damage(copy);
    assert.throws(() => validate(copy));
  }
});
test('experiment arms and production reconcile against reserve independently',async()=>{const {draft,experimentCost}=await import('../src/experiment.ts');assert.deepEqual(experimentCost(draft,35000),{total:15000,fits:true});assert.ok(!experimentCost(draft,14999).fits);assert.ok(!experimentCost({...draft,control:0},35000).fits)})
test('currency and unknown rates use the intended Unicode glyphs',async()=>{const {money,pct}=await import('../src/metrics.ts');assert.equal(money(65000),'\u20b965,000');assert.equal(pct(null),'\u2014')})
