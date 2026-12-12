import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, sep, extname } from "node:path";
import { observations, pct } from "../src/metrics.ts";
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const model = process.env.OLLAMA_MODEL || "qwen3:0.6b";
const questions = [
  "What deserves review?",
  "Where is evidence incomplete?",
  "Which placement retained the most orders?",
];
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".png": "image/png",
};
const routes = [
  "/",
  "/parallel",
  "/forensics",
  "/audience",
  "/trace",
  "/creative",
  "/experiments",
];
let busy = false;
http
  .createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(body));
    };
    try {
      const path = new URL(req.url, "http://localhost").pathname;
      if (path === "/api/copilot") {
        if (
          req.method !== "POST" ||
          req.headers.origin !== "http://" + req.headers.host ||
          !req.headers["content-type"]?.startsWith("application/json")
        )
          return send(403, { error: "Use the local workspace." });
        let body = "";
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 600)
            return send(413, { error: "Request too large." });
        }
        let input;
        try {
          input = JSON.parse(body);
        } catch {
          return send(400, { error: "Invalid JSON." });
        }
        if (
          !input ||
          !questions.includes(input.question) ||
          !["2026-12-08", "2026-12-12", "2026-12-15"].includes(input.date)
        )
          return send(400, { error: "Invalid question or cutoff." });
        if (busy) return send(429, { error: "Model is busy." });
        const rows = observations(input.date);
        const candidates =
          input.question === questions[1]
            ? rows.filter((r) => r.retained === null)
            : input.question === questions[2]
              ? rows.filter(
                  (r) =>
                    r.retained !== null &&
                    r.retained ===
                      Math.max(...rows.map((x) => x.retained ?? -1)),
                )
              : rows;
        if (!candidates.length)
          return send(200, {
            mode: "observed",
            message: "No matching records at this cutoff.",
          });
        const facts = candidates.map((r) => ({
          id: r.delivery,
          text:
            r.title +
            " · " +
            r.clicks.toLocaleString("en-IN") +
            " clicks · " +
            (r.retained === null
              ? "outcomes pending"
              : r.retained + " retained · " + pct(r.rate) + " returned"),
          sources: [r.delivery, ...(r.report ? [r.report.id] : [])],
        }));
        busy = true;
        try {
          const schema = {
            type: "object",
            properties: {
              ranked: {
                type: "array",
                items: { type: "string", enum: facts.map((f) => f.id) },
                minItems: 1,
                maxItems: 3,
              },
            },
            required: ["ranked"],
          };
          const result = await fetch("http://127.0.0.1:11434/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(60000),
            body: JSON.stringify({
              model,
              stream: false,
              think: false,
              format: schema,
              options: { temperature: 0, num_predict: 100 },
              messages: [
                {
                  role: "system",
                  content:
                    "Rank only the supplied evidence IDs by relevance to the question. Put the best match first. Return JSON matching the schema.",
                },
                {
                  role: "user",
                  content: JSON.stringify({ question: input.question, facts }),
                },
              ],
            }),
          });
          if (!result.ok) throw Error();
          const answer = await result.json(),
            ids = JSON.parse(answer.message.content).ranked;
          if (
            !Array.isArray(ids) ||
            !ids.length ||
            ids.length > 3 ||
            ids.some((id) => !facts.some((f) => f.id === id))
          )
            throw Error();
          return send(200, {
            mode: "live",
            model,
            records: [...new Set(ids)].map((id) =>
              facts.find((f) => f.id === id),
            ),
          });
        } finally {
          busy = false;
        }
      }
      if (req.method !== "GET" && req.method !== "HEAD")
        return send(405, { error: "Unsupported method." });
      const file = resolve(
        root,
        "." +
          (routes.includes(path) ? "/index.html" : decodeURIComponent(path)),
      );
      if (!file.startsWith(resolve(root) + sep))
        return send(404, { error: "Missing file." });
      let data;
      try {
        data = await readFile(file);
      } catch {
        return send(404, { error: "Missing file." });
      }
      res.writeHead(200, {
        "Content-Type": types[extname(file)] ?? "application/octet-stream",
      });
      res.end(req.method === "HEAD" ? undefined : data);
    } catch {
      send(503, { error: "Local model unavailable. Use the source ledger." });
    }
  })
  .listen(Number(process.env.PORT || 4174), "127.0.0.1", function () {
    console.log(
      "MarketTrace + local Copilot: http://127.0.0.1:" + this.address().port,
    );
  });
