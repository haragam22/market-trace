import { useMemo, useState } from "react";
import {
  GitFork,
  Plus,
  ArrowRight,
  ShieldCheck,
  Download,
  Trash2,
  Layers3,
  Activity,
} from "lucide-react";
import { observations, money, pct, type Row } from "./metrics";
import {
  defaults,
  optimize,
  simulate,
  verify,
  baseline,
  samples,
  upper,
  type Inputs,
} from "./engine";
const key = "markettrace:v1";
type Branch = { id: string; title: string; a: number[]; parent: string };
type Plan = ReturnType<typeof makePlan>;
import {draft,type Experiment} from "./experiment";
type State = { experiment?:Experiment;
  version: 1;
  date: string;
  s: Inputs;
  custom: Branch[];
  selected: string;
  history: Plan[];
};
const initial: State = {
  version: 1,
  date: "2026-12-12",
  s: defaults,
  custom: [],
  selected: "optimized",
  history: [],
};
const ranges: Record<keyof Inputs, [number, number]> = {
  budget: [0, 200000],
  limit: [0, 1],
  shock: [0, 2],
  inventory: [0, 5000],
  tolerance: [0, 1],
  scale: [10000, 250000],
  seed: [42, 42],
};
export function restore(): State {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "null");
    if (
      !v ||
      v.version !== 1 ||
      !Object.entries(ranges).every(
        ([k, [min, max]]) =>
          Number.isFinite(v.s[k]) && v.s[k] >= min && v.s[k] <= max,
      ) ||
      !["2026-12-08", "2026-12-12", "2026-12-15"].includes(v.date) ||
      !Array.isArray(v.history) ||
      !Array.isArray(v.custom) ||
      !v.custom.every(
        (b: Branch) =>
          typeof b.id === "string" &&
          typeof b.title === "string" &&
          Array.isArray(b.a) &&
          b.a.length === 3 &&
          b.a.every((n) => Number.isInteger(n) && n >= 0),
      )
    )
      return initial;
    return {
      ...v, experiment:v.experiment && Number.isInteger(v.experiment.ad) && v.experiment.ad>=0 && v.experiment.ad<3 && ["control","treatment","production"].every(k=>Number.isSafeInteger(v.experiment[k])&&v.experiment[k]>=0) ? v.experiment : draft,
      history: v.history.filter(
        (p: Plan) =>
          p?.datasetVersion === "synthetic-v1" &&
          Array.isArray(p.checks) &&
          Array.isArray(p.evidence) &&
          p.result &&
          p.scenario,
      ),
    };
  } catch {
    return initial;
  }
}
export function persist(state: State) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* Session remains usable when storage is unavailable. */
  }
}
export function useWorkspace() {
  const [state, set] = useState(restore);
  function update(change: Partial<State>) {
    set((prev) => {
      const next = { ...prev, ...change };
      persist(next);
      return next;
    });
  }
  return { state, update };
}
type Workspace = ReturnType<typeof useWorkspace>;
const assumptions = [
  "500 common seeded draws. Acquisition multiplier is mean-one lognormal with 15% CV.",
  "Confirmed orders use a calibrated exponential saturation curve and integer rounding. Inventory is shared proportionally using largest remainders.",
  "Return probability uses a Beta(1 + returns, 1 + retained) posterior. Return counts use a bounded, rounded normal approximation to the binomial.",
  "Rollout requires the upper endpoint of a 95% Wilson interval to clear the ceiling. Grid search checks the eight highest scoring candidates, then falls back to reserve.",
];
function makePlan(
  rows: Row[],
  branch: Branch,
  s: Inputs,
  date: string,
  version: number,
) {
  const started = performance.now(),
    result = simulate(rows, branch.a, s),
    simulated = performance.now(),
    checks = verify(rows, branch.a, s, result, date),
    checked = performance.now();
  return {
    version,
    datasetVersion: "synthetic-v1",
    synthetic: true,
    mode: "local",
    asOf: date,
    timestamp: new Date().toISOString(),
    events: [
      { stage: "Scenario simulated", ms: simulated - started },
      { stage: "Policy checked", ms: checked - simulated },
    ],
    durationMs: checked - started,
    scenario: {
      ...branch,
      ...s,
      allocations: Object.fromEntries(rows.map((r, i) => [r.id, branch.a[i]])),
    },
    samples,
    result,
    checks,
    verified: checks.every((c) => c.passed),
    evidence: rows.map((r, i) => ({
      id: r.id,
      delivery: r.delivery,
      report: r.report?.id ?? null,
      allocation: branch.a[i],
      upperReturn: upper(r),
    })),
    assumptions,
  };
}
function download(plan: Plan) {
  const url = URL.createObjectURL(
      new Blob([JSON.stringify(plan, null, 2)], { type: "application/json" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = "markettrace-plan-v" + plan.version + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
export function Markets({
  route,
  rows,
  w,
  inspect,
  navigate,
}: {
  route: string;
  rows: Row[];
  w: Workspace;
  inspect: (r: Row) => void;
  navigate: (p: string) => void;
}) {
  const { state, update } = w,
    { s, date } = state;
  const [revision, setRevision] = useState(0),
    [view, V] = useState(0);
  const branches = useMemo(
    () =>
      [
        {
          id: "equal",
          title: "Equal split",
          parent: "market",
          a: baseline("equal", rows, s),
        },
        {
          id: "ctr",
          title: "Click leader",
          parent: "market",
          a: baseline("ctr", rows, s),
        },
        {
          id: "optimized",
          title: "MarketTrace",
          parent: "market",
          a: optimize(rows, s, date),
        },
        ...state.custom,
      ].map((b) => {
        const result = simulate(rows, b.a, s);
        return {
          ...b,
          result,
          valid: verify(rows, b.a, s, result, date).every((c) => c.passed),
        };
      }),
    [s, date, state.custom, revision],
  );
  const selected = branches.find((b) => b.id === state.selected) ?? branches[2],
    r = selected.result;
  function duplicate() {
    const id = crypto.randomUUID(),
      branch = {
        id,
        title: "Custom " + (state.custom.length + 1),
        parent: selected.id,
        a: [...selected.a],
      };
    update({ custom: [...state.custom, branch], selected: id });
  }
  function change(k: keyof Inputs, v: number) {
    const [min, max] = ranges[k];
    update({
      s: {
        ...s,
        [k]: Math.min(
          max,
          Math.max(
            min,
            ["budget", "inventory", "scale"].includes(k) ? Math.round(v) : v,
          ),
        ),
      },
    });
  }
  function input(label: string, k: keyof Inputs, mult = 1, step = 1) {
    return (
      <label className="field">
        {label}
        <input
          type="number"
          min={ranges[k][0] * mult}
          max={ranges[k][1] * mult}
          step={step}
          value={Math.round(s[k] * mult * 100) / 100}
          onChange={(e) => change(k, Number(e.target.value) / mult)}
        />
      </label>
    );
  }
  function run() {
    const plan = makePlan(
      rows,
      selected,
      s,
      date,
      (state.history[0]?.version ?? 0) + 1,
    );
    update({ history: [plan, ...state.history].slice(0, 20) });
    V(0);
    navigate("/trace");
  }
  if (route === "/trace") {
    const plan = state.history[view] ?? state.history[0];
    return (
      <div className="panel">
        <div className="sectiontitle">
          <h2>Verification record</h2>
          {plan && (
            <button onClick={() => download(plan)}>
              <Download size={15} /> Export JSON
            </button>
          )}
        </div>
        {!plan ? (
          <>
            <p>
              Verify a scenario to record its allocations, evidence and policy
              checks.
            </p>
            <button className="primary" onClick={() => navigate("/parallel")}>
              Open Parallel Markets <ArrowRight size={15} />
            </button>
          </>
        ) : (
          <>
            <select
              aria-label="Plan history"
              value={view}
              onChange={(e) => V(+e.target.value)}
            >
              {state.history.map((p, i) => (
                <option key={p.version} value={i}>
                  Version {p.version} · {p.scenario.title}
                </option>
              ))}
            </select>
            <h3>
              {plan.verified ? "Verified plan" : "Policy checks failed"} ·{" "}
              {plan.scenario.title}
            </h3>
            <p>
              Local verifier · {new Date(plan.timestamp).toLocaleString()} ·
              report cutoff {plan.asOf}
            </p>
            <p>
              {money(plan.scenario.budget - plan.result.reserve)} rollout ·{" "}
              {money(plan.result.reserve)} reserve · seed {plan.scenario.seed}
            </p>
            {plan.checks.map((c) => (
              <div className="check" key={c.code}>
                {c.code}
                <em className={c.passed ? "" : "pending"}>
                  {c.passed ? "Passed" : "Failed"}
                </em>
              </div>
            ))}
            <h3>Execution trace</h3>
            {plan.events?.map((e) => (
              <div className="check" key={e.stage}>
                {e.stage}
                <small>{e.ms.toFixed(2)} ms</small>
              </div>
            ))}
            <h3>Source records</h3>
            {plan.evidence.map((e) => (
              <button
                key={e.id}
                onClick={() =>
                  inspect(observations(plan.asOf).find((r) => r.id === e.id)!)
                }
              >
                {e.delivery} / {e.report ?? "Pending"}
              </button>
            ))}
          </>
        )}
      </div>
    );
  }
  const comparison =
    selected.id === "optimized"
      ? branches.slice(0, 3)
      : [branches[0], branches[2], selected].filter(
          (b, i, all) => all.findIndex((x) => x.id === b.id) === i,
        );
  return (
    <>
      <section className="map">
        <div className="maphead">
          <label>
            <GitFork size={15} /> SCENARIO LINEAGE
          </label>
          <button onClick={duplicate}>
            <Plus size={14} /> Duplicate branch
          </button>
        </div>
        <div className="rootnode">
          <Layers3 size={19} />
          <span>
            Current market<small>{money(s.budget)} available</small>
          </span>
        </div>
        <div className="branches">
          {branches.map((b) => (
            <button
              className={"node " + (b.id === selected.id ? "selected" : "")}
              key={b.id}
              onClick={() => update({ selected: b.id })}
            >
              <label>
                {b.parent === "market"
                  ? "STRATEGY"
                  : (
                      "FROM " +
                      (branches.find((x) => x.id === b.parent)?.title ??
                        "saved branch")
                    ).toUpperCase()}
              </label>
              <strong>{b.title}</strong>
              <span>{money(s.budget - b.result.reserve)} rollout</span>
              <small>
                {b.result.p50 ?? "—"} P50 · {money(b.result.reserve)} reserve
              </small>
              <em className={b.valid ? "" : "pending"}>
                {b.valid ? "Policy passed" : "Outside policy"}
              </em>
            </button>
          ))}
        </div>
      </section>
      <div className="workgrid">
        <div className="panel">
          <label className="eyebrow">SCENARIO INPUTS</label>
          <h2>Market conditions</h2>
          {input("Rollout budget (₹)", "budget")}
          <input
            aria-label="Rollout budget slider"
            type="range"
            min="0"
            max="200000"
            step="1000"
            value={s.budget}
            onChange={(e) => change("budget", +e.target.value)}
          />
          {input("Return ceiling (%)", "limit", 100, 0.1)}
          {input("Acquisition cost shock (%)", "shock", 100)}
          <details>
            <summary>Model assumptions</summary>
            {input("Inventory (orders)", "inventory")}
            {input("Risk tolerance (%)", "tolerance", 100)}
            {input("Saturation scale (₹)", "scale")}
            {assumptions.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </details>
          <button
            onClick={() => {
              setRevision((v) => v + 1);
              update({ selected: "optimized" });
            }}
          >
            <Activity size={15} /> Find best allocation
          </button>
        </div>
        <div className="panel">
          <label className="eyebrow">CONDITIONAL ESTIMATE</label>
          <h2>{selected.title}</h2>
          <div aria-live="polite" className="result">
            {r.p50 ?? "—"} <small>median retained orders</small>
          </div>
          <p>
            {r.p10 ?? "—"} – {r.p90 ?? "—"} range (P10–P90) · {pct(r.risk)}{" "}
            violation risk
          </p>
          <p>
            {r.expected === null
              ? "Insufficient mature evidence"
              : r.expected.toFixed(1) + " expected retained"}{" "}
            · {r.cost === null ? "—" : money(r.cost)} per retained
          </p>
          <hr />
          {rows.map((row, i) => (
            <div className="allocation" key={row.id}>
              <span>
                {row.title}
                <small>{money(row.cap)} cap</small>
              </span>
              {!["equal", "ctr", "optimized"].includes(selected.id) ? (
                <input
                  aria-label={row.title + " allocation"}
                  type="number"
                  min="0"
                  max="200000"
                  value={selected.a[i]}
                  onChange={(e) =>
                    update({
                      custom: state.custom.map((b) =>
                        b.id === selected.id
                          ? {
                              ...b,
                              a: b.a.map((x, j) =>
                                i === j
                                  ? Math.max(
                                      0,
                                      Math.min(
                                        200000,
                                        Math.round(+e.target.value),
                                      ),
                                    )
                                  : x,
                              ),
                            }
                          : b,
                      ),
                    })
                  }
                />
              ) : (
                <b>{money(selected.a[i])}</b>
              )}
            </div>
          ))}
          <div className="allocation">
            <strong>Reserve</strong>
            <strong>{money(r.reserve)}</strong>
          </div>
          <button className="primary" onClick={run}>
            <ShieldCheck size={16} /> Verify plan
          </button>
          {state.custom.some((b) => b.id === selected.id) && (
            <button
              onClick={() =>
                update({
                  custom: state.custom.filter((b) => b.id !== selected.id),
                  selected: "optimized",
                })
              }
            >
              <Trash2 size={14} /> Remove
            </button>
          )}
        </div>
      </div>
      <div className="panel">
        <label className="eyebrow">COMMON SEED · 500 SAMPLES</label>
        <h2>Outcome intervals</h2>
        <p>Conditional synthetic estimates under shared assumptions.</p>
        {comparison.map((b) => (
          <div className="interval" key={b.id}>
            <b>{b.title}</b>
            <span>
              {b.result.p90 !== null && (
                <i
                  style={{
                    left:
                      (100 * b.result.p10!) /
                        Math.max(
                          1,
                          ...comparison.map((b) => b.result.p90 ?? 0),
                        ) +
                      "%",
                    width:
                      (100 * (b.result.p90 - b.result.p10!)) /
                        Math.max(
                          1,
                          ...comparison.map((b) => b.result.p90 ?? 0),
                        ) +
                      "%",
                  }}
                />
              )}
            </span>
            <small>
              {b.result.p90 === null
                ? "Pending evidence"
                : b.result.p10 + " – " + b.result.p90}
            </small>
          </div>
        ))}
      </div>
    </>
  );
}

