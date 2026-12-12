import source from "./data.json" with { type: "json" };
export function validate(data: typeof source) {
  const ids = new Set<string>();
  const unique = (id: string) => {
    if (!id || ids.has(id)) throw Error("Duplicate or missing ID: " + id);
    ids.add(id);
  };
  const count = (n: number, name: string) => {
    if (!Number.isSafeInteger(n) || n < 0)
      throw Error("Expected nonnegative integer: " + name);
  };
  for (const r of data.ads) {
    unique(r.id);
    unique(r.delivery);
    for (const k of ["spend", "clicks", "impressions", "cap"] as const)
      count(r[k], r.id + " " + k);
    if (r.clicks > r.impressions || r.published < r.end)
      throw Error("Invalid delivery totals or publication date: " + r.delivery);
  }
  for (const r of data.reports) {
    unique(r.id);
    const ad = data.ads.find((a) => a.delivery === r.delivery);
    if (!ad || r.published < ad.end)
      throw Error("Invalid report delivery or date: " + r.id);
    if (r.confirmed !== null) count(r.confirmed, r.id + " confirmed");
    if (r.returned !== null) count(r.returned, r.id + " returned");
    if (r.confirmed !== null && r.returned !== null && r.returned > r.confirmed)
      throw Error("Returns exceed confirmed orders: " + r.id);
  }
  return data;
}
