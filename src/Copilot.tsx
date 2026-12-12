import { useEffect, useRef, useState } from "react";
type Answer = {
  model: string;
  records: { id: string; text: string; sources: string[] }[];
};
export function Copilot({ date }: { date: string }) {
  const [question, Q] = useState("What deserves review?"),
    [answer, A] = useState<Answer | null>(null),
    [status, S] = useState("");
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  async function ask() {
    controller.current?.abort();
    const c = new AbortController();
    controller.current = c;
    S("Consulting the local model…");
    A(null);
    try {
      const r = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, date }),
        signal: c.signal,
      });
      if (!r.ok) throw Error();
      const v = await r.json();
      if (v.mode === "observed") {
        if (!c.signal.aborted) S(v.message);
        return;
      }
      if (v.mode !== "live" || !Array.isArray(v.records)) throw Error();
      if (!c.signal.aborted) {
        A(v);
        S("Live evidence ranking · " + v.model);
      }
    } catch {
      if (!c.signal.aborted)
        S(
          "Local model unavailable. The delivery ledger below contains the cutoff-valid evidence.",
        );
    }
  }
  return (
    <details className="panel copilot">
      <summary>Market Intelligence Copilot</summary>
      <p>
        The optional local model ranks source records for your question.
        Campaign values come from the ledger.
      </p>
      <select
        aria-label="Evidence question"
        value={question}
        onChange={(e) => {
          controller.current?.abort();
          Q(e.target.value);
          A(null);
          S("");
        }}
      >
        {[
          "What deserves review?",
          "Where is evidence incomplete?",
          "Which placement retained the most orders?",
        ].map((q) => (
          <option key={q}>{q}</option>
        ))}
      </select>
      <button onClick={ask} disabled={status.startsWith("Consulting")}>
        Ask Copilot
      </button>
      <output aria-live="polite">{status}</output>
      {answer && (
        <ol>
          {answer.records.map((r) => (
            <li key={r.id}>
              {r.text}
              <small>{r.sources.join(" / ")}</small>
            </li>
          ))}
        </ol>
      )}
    </details>
  );
}
