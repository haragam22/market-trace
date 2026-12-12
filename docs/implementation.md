# MarketTrace — Implementation plan
Frontend-first hackathon sprint. The time boxes are planning assumptions, not promises or official deadlines. Verify submission cutoff independently. Reserve the final two hours for packaging even if P1 features remain incomplete. Do not begin a live integration before the core demo is deployed.

## Phase 0 — Lock and scaffold (30–45 min)
**Prerequisite:** read AGENTS, idea, design, technical and data contracts. Initialize React/TS/Vite/npm; install only required packages; initialize git; add .gitignore and .env.example. Build shell, routes, CSS tokens, fixture and shared types. Decide if optional server is worth time (default no until core works).
**Gate:** npm install/build works, seed loaded, desktop shell renders, no secrets, public repo not required until team chooses it.

## Phase 1 — First impression (2–3 h)
Build Command Centre and Forensics from actual core metric selectors. Hero plan may initially be explicitly labelled prepared example until optimizer completes. Make three original ad assets, evidence drawer, purposeful chart and pending states. Focus on hierarchy, typography, polish. Reuse components, not cloned pages. Capture first screenshot.
**Gate:** KPI values match fixture; click leader and retained-order leader are clear; evidence opens and source IDs match; navigation and responsive shell work. Replace prepared plan in Phase 2.

## Phase 2 — Flagship Parallel Markets (3–4 h)
Implement core metrics, seeded simulation, grid optimizer, verifier, comparison and persistent state. Build branch canvas, controls, quantile charts, reserve ribbon, risk checklist. Implement actual state changes, baseline statuses and export. Wire Command Centre to computed plan. Keep simulation simple and bounded; no training pipeline required.
**Gate:** changing budget or shock recomputes estimates; custom branch works; 8% constraint rejects unsafe rollout; no pending rollout; valid caps, exact reserve; same seed reproducible; all primary CTAs functional. Main journey deployable now.

## Phase 3 — Trust and narrative (1.5–2 h)
Implement Decision Trace actual pipeline events, source details, plan history and experiment proposal. Build future snapshot update path and show difference. Add creative studio with original media and grounded prepared suggestions. Add Audience Twin if time, otherwise omit route or label clearly as concept. Use no fake live LLM or artificial event delays.
**Gate:** judge can inspect a source, view verification, propose test within reserve, and export plan. If future snapshot implemented, cutoff changes visibly and no old report is overwritten.

## Phase 4 — UI refinement / optional live AI (2–3 h)
First refine hero composition, branch map, responsive views, chart labels, keyboard and loading/error states. Then optionally add thin FastAPI adapter for real multimodal description and brief generation, schema validation, timeout and explicit local fallback. Add optional CSV import or segmentation only if main path stable. No auth, billing, real ads or sprawling agent framework.
**Gate:** no visual regressions; core works without any server or API key; optional model mode honest; assets accessible; no hidden API credentials; production build succeeds.

## Phase 5 — Evaluation and submission (2 h protected)
Run unit and scenario tests per evaluation.md. Deploy static site with SPA fallback and verify direct links. Capture actual screenshots (dashboard, forensics, branch simulation, trace, creative/experiment if shipped). Record 90–120s demo, optional but valuable. Populate 12-section submission document from submission.md, convert to PDF or DOCX under 10 MB, verify pages and links. Public repo must include code, README, dependency file and safe environment example; review git history for secrets, fixture licence and asset ownership. Submit once using correct details and save confirmation.
**Gate:** fresh clone runs, public deployment and repo verified, doc is honest and complete, screenshots from actual app, tests and limitations included. Confirm official cutoff and registration status; no deadline assumed here.

## 2. Scope control if time collapses
- Under 4 productive hours: one polished Command Centre + integrated scenario workspace, real selector/constraint logic and export; fewer routes. No optional API.
- 4–8 hours: complete core hero and forensics, evidence and verification; simple experiment form, deterministic text.
- 8–12 hours: add creative assets, scenario distribution, robust tests and responsive refinement.
- 12+ hours: optional AI adapter, audience and richer experiment flow, only if stable.
Do not sacrifice correct numbers, the flagship interaction, screenshots or packaging for feature count.

## 3. Parallel team split (if applicable)
A: shell/design/components and Command Centre. B: metrics/simulation/optimizer/verifier with typed contracts. C: Parallel Markets + trace UI, consumes local adapter. D: creative assets, test workflow, documentation and deployment. One integration owner; agree fixtures/contracts immediately. Solo: follow phases sequentially. Integrate small commits; avoid simultaneous editing of state contracts without communication.

## 4. Definition of done
A feature is shipped only if navigable, functional, uses labelled data, handles invalid states and has a reproducible demo. Distinguish live, local, prepared, synthetic and future modes. No fake numerical predictions, fabricated token logs, invented customer testimonials or false agent activity. A screenshot is evidence of UI, not statistical validity.
