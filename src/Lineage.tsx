import { useState } from "react";
import { GitFork, Plus, Layers3 } from "lucide-react";
import { money, pct } from "./metrics";
type Branch = {
  id: string;
  title: string;
  parent: string;
  valid: boolean;
  result: {
    p10: number | null;
    p50: number | null;
    p90: number | null;
    risk: number | null;
    reserve: number;
  };
};
export function Lineage({
  branches,
  selected,
  budget,
  select,
  duplicate,
}: {
  branches: Branch[];
  selected: Branch;
  budget: number;
  select: (id: string) => void;
  duplicate: () => void;
}) {
  const parent = branches.find((b) => b.id === selected.parent);
  const siblings = branches.filter((b) => b.parent === selected.parent);
  const children = branches.filter((b) => b.parent === selected.id);
  const index = siblings.findIndex((b) => b.id === selected.id);
  return (
    <section className="map atlas">
      <div className="maphead">
        <label>
          <GitFork size={16} /> SCENARIO LINEAGE
        </label>
        <button onClick={duplicate}>
          <Plus size={14} /> Duplicate branch
        </button>
      </div>
      <div className="atlasHeader">
        <div>
          <small>{parent ? "PARENT STRATEGY" : "MARKET ORIGIN"}</small>
          <h2>
            {parent ? (
              <button onClick={() => select(parent.id)}>
                {parent.title} ↗
              </button>
            ) : (
              "Playfield Toys"
            )}
          </h2>
          <span>{money(budget)} available</span>
        </div>
        <div className="atlasForecast">
          <small>SELECTED · {selected.title}</small>
          <strong>{selected.result.p50?.toLocaleString() ?? "—"}</strong>
          <span>median retained orders</span>
        </div>
      </div>
      <div className="atlasScroller">
        <div style={{ minWidth: Math.max(0, siblings.length * 152) }}>
          <svg
            role="img"
            aria-label="Strategy paths from the current origin to its direct branches"
            className="paths"
            viewBox="0 0 1000 98"
            preserveAspectRatio="none"
          >
            {siblings.map((b, i) => {
              const x = ((i + 0.5) * 1000) / siblings.length,
                active = i === index;
              return (
                <g key={b.id} className={active ? "lit" : ""}>
                  {Array.from({ length: 13 }, (_, j) => {
                    const d = (j - 6) * 1.7;
                    return (
                      <path
                        key={j}
                        d={`M 82 1 C ${82 + d * 1.9} ${50 + d}, ${x + d * 4} ${30 + d}, ${x + d * 0.32} 93`}
                      />
                    );
                  })}
                  <circle cx={x} cy="93" r="4" />
                </g>
              );
            })}
          </svg>
          <div
            className="destinations"
            style={{
              gridTemplateColumns: "repeat(" + siblings.length + ",1fr)",
            }}
          >
            {siblings.map((b) => (
              <button
                aria-pressed={b.id === selected.id}
                className={
                  "destination " + (b.id === selected.id ? "current" : "")
                }
                key={b.id}
                onClick={() => select(b.id)}
              >
                <small>
                  {b.valid ? "✓ Policy passed" : "△ Outside policy"}
                </small>
                <b>{b.title}</b>
                <span>{money(budget - b.result.reserve)} rollout</span>
                <small>
                  {b.result.p50 ?? "—"} P50 · {money(b.result.reserve)} reserve
                </small>
              </button>
            ))}
          </div>
        </div>
      </div>
      {children.length > 0 && (
        <div className="descendants">
          Derived branches{" "}
          {children.map((b) => (
            <button key={b.id} onClick={() => select(b.id)}>
              {b.title} ↗
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
export function Compare({
  branches,
  selected,
}: {
  branches: Branch[];
  selected: Branch;
}) {
  const [other, setOther] = useState("ctr");
  const options = branches.filter((b) => b.id !== selected.id),
    peer = options.find((b) => b.id === other) ?? options[0];
  if (!peer) return null;
  const pair = [selected, peer],
    max = Math.max(1, ...pair.map((b) => b.result.p90 ?? 0));
  return (
    <section className="panel comparison">
      <div className="sectiontitle">
        <div>
          <label className="eyebrow">UNCERTAINTY · 500 MATCHED DRAWS</label>
          <h2>Compare outcome ranges</h2>
        </div>
        <label>
          Compare with{" "}
          <select value={peer.id} onChange={(e) => setOther(e.target.value)}>
            {options.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      {pair.map((b) => (
        <div className="quant" key={b.id}>
          <div>
            <strong>{b.title}</strong>
            <small>{b.valid ? "Policy passed" : "Outside policy"}</small>
          </div>
          {b.result.p50 === null ? (
            <p>Pending outcome evidence</p>
          ) : (
            <div>
              <div className="ruler">
                <i
                  style={{
                    left: (100 * b.result.p10!) / max + "%",
                    width: (100 * (b.result.p90! - b.result.p10!)) / max + "%",
                  }}
                />
                <b style={{ left: (100 * b.result.p50) / max + "%" }} />
              </div>
              <small>
                P10 {b.result.p10}　·　P50 {b.result.p50}　·　P90 {b.result.p90}
              </small>
            </div>
          )}
          <div>
            <strong>{pct(b.result.risk)}</strong>
            <small>violation risk</small>
          </div>
        </div>
      ))}
      <small>
        Central 80% of modeled retained orders. Both strategies share the same
        scale and assumptions.
      </small>
    </section>
  );
}
