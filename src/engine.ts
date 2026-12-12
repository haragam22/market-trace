import type { Row } from "./metrics.ts";
export const defaults = {
  budget: 100000,
  limit: 0.08,
  shock: 0,
  inventory: 1600,
  tolerance: 0.1,
  scale: 100000,
  seed: 42,
};
export type Inputs = typeof defaults;
export const samples = 500;
const total = (v: number[]) => v.reduce((a, b) => a + b, 0);
export function upper(r: Row) {
  if (!r.confirmed || r.rate === null) return null;
  const z = 1.96,
    n = r.confirmed,
    p = r.rate;
  return (
    (p +
      (z * z) / (2 * n) +
      z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) /
    (1 + (z * z) / n)
  );
}
function mean(r: Row, x: number, s: Inputs) {
  return !r.confirmed || !r.spend
    ? 0
    : (r.confirmed * Math.expm1(-x / s.scale)) /
        Math.expm1(-r.spend / s.scale) /
        (1 + s.shock);
}
function generator(seed: number) {
  let x = seed >>> 0;
  const u = () => {
    x = (Math.imul(1664525, x) + 1013904223) >>> 0;
    return (x + 0.5) / 4294967296;
  };
  const normal = () =>
    Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
  function gamma(shape: number): number {
    const d = shape - 1 / 3,
      c = 1 / Math.sqrt(9 * d);
    while (true) {
      const z = normal(),
        v = (1 + c * z) ** 3;
      if (v <= 0) continue;
      const t = u();
      if (
        t < 1 - 0.0331 * z ** 4 ||
        Math.log(t) < (z * z) / 2 + d * (1 - v + Math.log(v))
      )
        return d * v;
    }
  }
  return { normal, gamma };
}
export function simulate(rows: Row[], a: number[], s: Inputs) {
  const spent = total(a),
    reserve = s.budget - spent;
  if (rows.some((r, i) => a[i] > 0 && (r.retained === null || !r.spend)))
    return {
      reserve,
      p10: null,
      p50: null,
      p90: null,
      expected: null,
      risk: null,
      cost: null,
    };
  const values: number[] = [],
    mu = rows.map((r, i) => mean(r, a[i], s)),
    sigma = Math.sqrt(Math.log1p(0.15 ** 2));
  const rng = generator(s.seed);
  let violations = 0;
  for (let n = 0; n < samples; n++) {
    const probs: number[] = [],
      noise: number[] = [];
    const orders = rows.map((r, i) => {
      const g = rng.gamma(1 + (r.returned ?? 0)),
        h = rng.gamma(1 + (r.retained ?? 0));
      probs.push(g / (g + h));
      noise.push(rng.normal());
      return Math.round(
        mu[i] * Math.exp(sigma * rng.normal() - (sigma * sigma) / 2),
      );
    });
    const count = total(orders);
    if (count > s.inventory) {
      const scaled = orders.map((x) => (x * s.inventory) / count);
      scaled.forEach((x, i) => (orders[i] = Math.floor(x)));
      const left = s.inventory - total(orders);
      scaled
        .map((x, i) => ({ i, rem: x - orders[i] }))
        .sort((a, b) => b.rem - a.rem)
        .slice(0, left)
        .forEach(({ i }) => orders[i]++);
    }
    const fulfilled = total(orders),
      returns = total(
        orders.map((k, i) =>
          Math.max(
            0,
            Math.min(
              k,
              Math.round(
                k * probs[i] +
                  noise[i] * Math.sqrt(k * probs[i] * (1 - probs[i])),
              ),
            ),
          ),
        ),
      );
    values.push(fulfilled - returns);
    if (fulfilled && returns / fulfilled > s.limit) violations++;
  }
  values.sort((a, b) => a - b);
  const expected = total(values) / samples;
  return {
    reserve,
    p10: values[50],
    p50: values[250],
    p90: values[450],
    expected,
    risk: violations / samples,
    cost: expected ? spent / expected : null,
  };
}
export function verify(
  rows: Row[],
  a: number[],
  s: Inputs,
  result: ReturnType<typeof simulate>,
  date: string,
) {
  const funded = rows.filter((_, i) => a[i] > 0);
  return [
    {
      code: "Budget reconciliation",
      passed:
        a.length === rows.length &&
        a.every((x) => Number.isSafeInteger(x) && x >= 0) &&
        result.reserve >= 0 &&
        total(a) + result.reserve === s.budget,
    },
    {
      code: "Placement eligibility and caps",
      passed: rows.every((r, i) => !a[i] || (r.eligible && a[i] <= r.cap)),
    },
    {
      code: "Mature outcome evidence",
      passed: funded.every((r) => r.retained !== null && r.spend > 0),
    },
    {
      code: "Conservative return ceiling",
      passed: funded.every((r) => (upper(r) ?? Infinity) <= s.limit),
    },
    {
      code: "Simulated violation tolerance",
      passed: result.risk !== null && result.risk <= s.tolerance,
    },
    {
      code: "Inventory ceiling",
      passed: result.p90 !== null && result.p90 <= s.inventory,
    },
    {
      code: "Report cutoff and source IDs",
      passed: funded.every(
        (r) =>
          r.report?.id &&
          r.report.published <= date &&
          r.end <= date &&
          r.published <= date,
      ),
    },
  ];
}
export function optimize(rows: Row[], s: Inputs, date: string) {
  const best: { a: number[]; score: number; spent: number }[] = [];
  const a = rows.map(() => 0);
  function visit(i: number, left: number) {
    if (i === rows.length) {
      const mu = rows.map((r, j) => mean(r, a[j], s)),
        factor = Math.min(1, s.inventory / (total(mu) || 1)),
        score = total(mu.map((x, j) => x * (1 - (rows[j].rate ?? 0)))) * factor;
      const item = { a: [...a], score, spent: s.budget - left };
      if (best.length < 8 || score >= best[best.length - 1].score) {
        best.push(item);
        best.sort((x, y) => y.score - x.score || x.spent - y.spent);
        if (best.length > 8) best.pop();
      }
      return;
    }
    const r = rows[i],
      cap =
        r.eligible && (upper(r) ?? Infinity) <= s.limit
          ? Math.min(r.cap, left)
          : 0;
    for (let x = 0; x < cap; x += 1000) {
      a[i] = x;
      visit(i + 1, left - x);
    }
    a[i] = cap;
    visit(i + 1, left - cap);
  }
  visit(0, s.budget);
  for (const candidate of best) {
    const result = simulate(rows, candidate.a, s);
    if (verify(rows, candidate.a, s, result, date).every((c) => c.passed))
      return candidate.a;
  }
  return rows.map(() => 0);
}
export function baseline(kind: string, rows: Row[], s: Inputs) {
  const highest = Math.max(...rows.map((r) => r.ctr ?? -1)),
    leader = rows.findIndex((r) => r.ctr === highest);
  return rows.map((_, i) =>
    kind === "equal"
      ? Math.floor(s.budget / rows.length) +
        (i < s.budget % rows.length ? 1 : 0)
      : i === leader
        ? s.budget
        : 0,
  );
}
