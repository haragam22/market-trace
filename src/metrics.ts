import fixture from "./data.json" with { type: "json" };
import { validate } from "./validate.ts";
export const data = validate(fixture);
export const ratio = (n: number, d: number) => (d > 0 ? n / d : null);
export function observations(date: string) {
  return data.ads
    .filter((a) => a.published <= date && a.end <= date)
    .map((a) => {
      const report = data.reports
        .filter((o) => o.delivery === a.delivery && o.published <= date)
        .sort((x, y) => y.published.localeCompare(x.published))[0];
      const confirmed = report?.confirmed ?? null,
        returned = report?.returned ?? null;
      const retained =
        confirmed !== null && returned !== null ? confirmed - returned : null;
      return {
        ...a,
        report,
        confirmed,
        returned,
        retained,
        ctr: ratio(a.clicks, a.impressions),
        rate:
          returned !== null && confirmed !== null
            ? ratio(returned, confirmed)
            : null,
        cost: retained === null ? null : ratio(a.spend, retained),
      };
    });
}
export type Row = ReturnType<typeof observations>[number];
export function totals(rows: Row[]) {
  const mature = rows.filter((r) => r.retained !== null);
  const sum = (k: "confirmed" | "returned" | "retained" | "spend") =>
    mature.reduce((n, r) => n + (r[k] ?? 0), 0);
  return {
    retained: sum("retained"),
    rate: ratio(sum("returned"), sum("confirmed")),
    cost: ratio(sum("spend"), sum("retained")),
    coverage: mature.length,
  };
}
export const money = (n: number) =>
  "\u20b9" + Math.round(n).toLocaleString("en-IN");
export const pct = (n: number | null) =>
  n === null ? "\u2014" : (100 * n).toFixed(2).replace(/\.00$/, "") + "%";
