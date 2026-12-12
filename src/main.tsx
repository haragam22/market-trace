import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Workflow,
  LayoutDashboard,
  ScanLine,
  GitFork,
  ListTree,
  Box,
  ArrowUpRight,
  ArrowRight,
  RotateCcw,
  CalendarDays,
  Layers3,
  Database,
  Wallet,
  PackageCheck,
  Undo2,
  Target,
  Activity,
  Menu,
  X,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { data, observations, totals, money, pct, type Row } from "./metrics";
import "./style.css";
import "./markets.css";
import "./refinement.css";
import { Copilot } from "./Copilot";
import { Markets, useWorkspace } from "./Markets";
import { optimize, defaults } from "./engine";
import { Learning } from "./Learning";
const links = [
  ["/", "Command Centre", LayoutDashboard],
  ["/forensics", "Market Forensics", ScanLine],
  ["/parallel", "Parallel Markets", GitFork],
  ["/audience", "Audience Twin", Target],
  ["/creative", "Creative Studio", Layers3],
  ["/experiments", "Experiment Lab", SlidersHorizontal],
  ["/trace", "Decision Trace", ListTree],
] as const;
export function go(path: string) {
  history.pushState({}, "", path);
  dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}
export function App() {
  const [route, setRoute] = useState(location.pathname),
    [source, setSource] = useState<Row | null>(null),
    [menu, setMenu] = useState(false);
  useEffect(() => {
    const nav = () => {
      setRoute(location.pathname);
      setMenu(false);
      setSource(null);
    };
    window.addEventListener("popstate", nav);
    return () => window.removeEventListener("popstate", nav);
  }, []);
  const w = useWorkspace(),
    date = w.state.date,
    setDate = (date: string) => w.update({ date });
  const rows = observations(date),
    t = totals(rows),
    name = links.find((l) => l[0] === route)?.[1] ?? "Command Centre";
  return (
    <div className="shell">
      <aside className={menu ? "open" : ""}>
        <div className="brand">
          <Workflow />
          MarketTrace
        </div>
        <div className="workspace">
          <Box />
          <div>
            <strong>Playfield Toys</strong>
            <small>Campaign workspace</small>
          </div>
        </div>
        <label className="navlabel">WORKSPACE</label>
        <nav>
          {links.map(([url, label, Icon]) => (
            <a
              key={url}
              href={url}
              aria-current={url === route ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                go(url);
              }}
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </nav>
        <footer>
          <Database size={16} />
          <span>
            Local workspace<small>Dataset · synthetic-v1</small>
          </span>
        </footer>
      </aside>
      <main>
        <header>
          <button
            className="hamb"
            aria-label="Toggle navigation"
            onClick={() => setMenu(!menu)}
          >
            <Menu />
          </button>
          <span>
            Workspace <ChevronRight size={13} /> <b>{name}</b>
          </span>
          <div>
            <span className="chip">Synthetic demo</span>
            <button
              aria-label="Reset demo"
              title="Reset demo"
              onClick={() => {
                if (confirm("Reset saved scenarios and restore the demo?")) {
                  localStorage.removeItem("markettrace:v1");
                  location.href = "/";
                }
              }}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </header>
        <section className="content">
          <div className="eyebrow">
            <i />
            {route === "/" ? "CAMPAIGN INTELLIGENCE" : name.toUpperCase()}
          </div>
          <div className="heading">
            <h1>{route === "/" ? "Make the next rupee count." : name}</h1>
            <label className="date">
              <CalendarDays size={16} />
              <select
                aria-label="Report cutoff"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              >
                {["2026-12-08", "2026-12-12", "2026-12-15"].map((d) => (
                  <option key={d} value={d}>
                    {d.slice(-2)} Dec 2026
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="subtitle">
            Playfield Toys <span>/</span> Year-end campaign
          </p>
          {route === "/" ? (
            <>
              <div className="kpis">
                {[
                  [
                    Wallet,
                    "Available budget",
                    money(w.state.s.budget),
                    "Rollout capital",
                  ],
                  [
                    PackageCheck,
                    "Retained orders",
                    t.coverage ? t.retained : "—",
                    "Mature reports",
                  ],
                  [Undo2, "Return rate", pct(t.rate), "Mature orders only"],
                  [
                    Target,
                    "Cost per retained",
                    t.cost === null ? "—" : "₹" + t.cost.toFixed(2),
                    t.coverage + " of 3 reports mature",
                  ],
                ].map(([Icon, label, value, note]) => {
                  const I = Icon as typeof Wallet;
                  return (
                    <article key={String(label)}>
                      <label>
                        <I size={16} />
                        {String(label)}
                      </label>
                      <strong>{String(value)}</strong>
                      <small>{String(note)}</small>
                    </article>
                  );
                })}
              </div>
              <Hero rows={rows} w={w} />
              <Ledger rows={rows} inspect={setSource} />
            </>
          ) : route === "/forensics" ? (
            <>
              <Copilot key={date} date={date} />
              <Forensics rows={rows} inspect={setSource} />
            </>
          ) : ["/audience", "/creative", "/experiments"].includes(route) ? (
            <Learning
              route={route}
              rows={rows}
              w={w}
              inspect={setSource}
              navigate={go}
            />
          ) : (
            <Markets
              route={route}
              rows={rows}
              w={w}
              navigate={go}
              inspect={setSource}
            />
          )}
        </section>
      </main>
      {source && <Drawer row={source} close={() => setSource(null)} />}
    </div>
  );
}
function Hero({
  rows,
  w,
}: {
  rows: Row[];
  w: ReturnType<typeof useWorkspace>;
}) {
  const a = React.useMemo(
      () => optimize(rows, w.state.s, w.state.date),
      [w.state.s, w.state.date],
    ),
    spent = a.reduce((a, b) => a + b, 0);
  return (
    <section className="hero">
      <div className="heroText">
        <label>
          <GitFork size={15} /> NEXT MOVE
        </label>
        <h2>
          {spent
            ? "Put " + money(spent) + " to work."
            : "Hold capital in reserve."}
        </h2>
        <p>
          {spent
            ? "Allocate to " +
              rows
                .filter((r, i) => a[i] > 0)
                .map((r) => r.title)
                .join(" and ") +
              " and keep " +
              money(w.state.s.budget - spent) +
              " in reserve under the current rollout policy."
            : "No funded candidate cleared the current constraints."}
        </p>
        <button className="primary" onClick={() => go("/parallel")}>
          Explore alternatives <ArrowRight size={16} />
        </button>
      </div>
      <div className="capitalRibbon">
        <div>
          <span>
            Rollout <b>{money(spent)}</b>
          </span>
          <span>
            Reserve <b>{money(w.state.s.budget - spent)}</b>
          </span>
        </div>
        <div className="capitalTrack">
          <i
            style={{
              width:
                (w.state.s.budget ? (100 * spent) / w.state.s.budget : 0) + "%",
            }}
          />
        </div>
      </div>
      <div className="terrain">
        <img
          src="/landscape.svg"
          alt="Illustrative violet wireframe landscape"
        />
        <small>FIG. 01　/　SCENARIO LANDSCAPE</small>
      </div>
    </section>
  );
}
function Ledger({ rows, inspect }: { rows: Row[]; inspect: (r: Row) => void }) {
  return (
    <section className="ledger">
      <div className="sectiontitle">
        <div>
          <label className="eyebrow">OBSERVED EVIDENCE</label>
          <h2>Campaign signals</h2>
        </div>
        <button onClick={() => go("/forensics")}>
          Open forensics <ArrowUpRight size={15} />
        </button>
      </div>
      {rows.map((r, i) => (
        <button key={r.id} className="signal" onClick={() => inspect(r)}>
          <img src={"/CR-0" + (i + 1) + ".svg"} alt="" />
          <span>
            <b>{r.title}</b>
            <small>
              {r.scope.slice(2)} · {r.id}
            </small>
          </span>
          <span className="signalbar">
            <i style={{ width: r.clicks / 85 + "%" }} />
          </span>
          <span>
            <b>{r.clicks.toLocaleString()}</b>
            <small>Clicks</small>
          </span>
          <span>
            <b>{r.retained ?? "—"}</b>
            <small>Retained</small>
          </span>
          <em className={r.retained === null ? "pending" : ""}>
            {r.retained === null ? "Pending" : "Observed"}
          </em>
          <ArrowUpRight size={15} />
        </button>
      ))}
    </section>
  );
}
function Drawer({ row: r, close }: { row: Row; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close}>
      <button className="close" aria-label="Close evidence" onClick={close}>
        <X />
      </button>
      <label className="eyebrow">SOURCE EVIDENCE · {r.id}</label>
      <h2>{r.title}</h2>
      <img
        width="100%"
        src={"/CR-" + r.id.slice(2) + ".svg"}
        alt={
          [
            "Discount-led toy car illustration",
            "Building block assembly illustration",
            "Hands opening a toy package",
          ][Number(r.id.slice(-1)) - 1]
        }
      />
      <p>
        Observed delivery · {r.delivery} · {r.published}
      </p>
      <p>
        {r.clicks} clicks / {r.impressions} impressions = {pct(r.ctr)} CTR
      </p>
      <hr />
      <p>
        {r.report?.id ?? "Awaiting report"} · {r.report?.published ?? "Pending"}
      </p>
      <p>
        {r.retained === null
          ? "Pending outcomes. " + (r.id === "A-03" ? "Expected 15 Dec." : "")
          : r.confirmed +
            " confirmed − " +
            r.returned +
            " returns = " +
            r.retained +
            " retained orders."}
      </p>
      <p>Return rate　{pct(r.rate)}</p>
      <small>Original synthetic campaign artwork and records.</small>
    </dialog>
  );
}
function Forensics({
  rows,
  inspect,
}: {
  rows: Row[];
  inspect: (r: Row) => void;
}) {
  const [metric, M] = useState<"clicks" | "retained" | "confirmed" | "rate">(
      "retained",
    ),
    [scope, S] = useState("All scopes"),
    [sort, T] = useState(false),
    [ad, A] = useState("A-01");
  const filtered = rows
    .filter((r) => scope === "All scopes" || r.scope === scope)
    .sort((a, b) => (sort ? (b[metric] ?? -1) - (a[metric] ?? -1) : 0));
  const focus = filtered.find((r) => r.id === ad) ?? filtered[0];
  return (
    <>
      <div className="panel">
        <div className="sectiontitle">
          <h2>Outcome comparison</h2>
          <select
            aria-label="Channel scope"
            value={scope}
            onChange={(e) => S(e.target.value)}
          >
            {["All scopes", "S-GOOGLE", "S-INSTAGRAM"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="tabs">
          {(["clicks", "confirmed", "retained", "rate"] as const).map((m) => (
            <button
              className={metric === m ? "active" : ""}
              key={m}
              onClick={() => M(m)}
            >
              {m === "rate" ? "Return rate" : m}
            </button>
          ))}
        </div>
        {filtered.map((r) => (
          <button className="chartrow" key={r.id} onClick={() => inspect(r)}>
            <b>{r.title}</b>
            <span>
              <i
                style={{
                  width:
                    (100 * (r[metric] ?? 0)) /
                      Math.max(...filtered.map((r) => r[metric] ?? 0), 0.001) +
                    "%",
                }}
              />
            </span>
            {r[metric] === null
              ? "Pending"
              : metric === "rate"
                ? pct(r.rate)
                : r[metric]}
          </button>
        ))}
      </div>
      <div className="panel">
        <div className="sectiontitle">
          <h2>Delivery ledger</h2>
          <button onClick={() => T(!sort)}>
            {sort ? "Source order" : "Sort by " + metric}
          </button>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Ad / scope",
                  "Spend",
                  "Clicks",
                  "Confirmed",
                  "Returns",
                  "Retained",
                  "Return rate",
                  "Cost / retained",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <button onClick={() => inspect(r)}>{r.title}</button>
                    <small>{r.scope}</small>
                  </td>
                  {[
                    money(r.spend),
                    r.clicks,
                    r.confirmed,
                    r.returned,
                    r.retained,
                    pct(r.rate),
                    r.cost === null ? "—" : "₹" + r.cost.toFixed(2),
                  ].map((v, i) => (
                    <td key={i}>{v ?? "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {focus && (
        <div className="panel">
          <div className="sectiontitle">
            <h2>Delivery funnel</h2>
            <select
              aria-label="Funnel placement"
              value={focus.id}
              onChange={(e) => A(e.target.value)}
            >
              {filtered.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </div>
          <div className="funnel">
            {(["impressions", "clicks", "confirmed", "retained"] as const).map(
              (k) => (
                <div key={k}>
                  <small>{k}</small>
                  <strong>{focus[k]?.toLocaleString() ?? "Pending"}</strong>
                </div>
              ),
            )}
          </div>
          <button onClick={() => inspect(focus)}>
            Inspect source {focus.delivery} <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
