# MarketTrace — Technical architecture
**Decision:** frontend-first, local-first, deterministic core. Product scope in `idea.md`; UI contract in `design.md`. All features are proposed until implemented and tested.

## 1. Stack and boundaries
Use React + TypeScript + Vite, Tailwind, shadcn/ui (or accessible primitives), Recharts, React Flow or SVG, and Framer Motion/Motion if needed. npm, one root lockfile. Use TypeScript modules for core numerical functions and fixtures so the static application remains fully functional without a backend. Add a thin optional Python FastAPI backend for structured LLM creative interpretation/briefs if time allows; no mandatory server for judging. If no live AI is configured, display deterministic analyst text and labelled prepared creative observations. No secret in VITE_* variables, no real ad API credentials. Avoid heavy framework, auth, external database, queue, vector DB, agent framework, container cluster. Use browser localStorage for versioned scenarios (non-sensitive demo only); reset and import validation. Future cloud migration: storage/API adapters, PostgreSQL, background workers, tenancy.

## 2. Architecture
```mermaid
flowchart TD
  UI[React workspace] --> S[Shared state / selectors]
  S --> D[Validated demo data or CSV import]
  S --> M[Metric and cutoff engine]
  M --> E[Evidence index]
  M --> P[Response model and simulation]
  P --> O[Constrained allocation search]
  O --> V[Deterministic verifier]
  V --> S
  E --> X[Explanation and experiment builder]
  X --> S
  S -. optional .-> API[FastAPI / model adapter]
  API --> L[Multimodal LLM]
  L --> API
  API --> X
```
A shared state object contains dataset version, asOf, business constraints, scenarios, selected ad, plan history, evidence records, actual trace events. UI components consume selectors; never recompute formulas independently. Model-produced output is advisory, typed and validated. Optimizer/verifier own all financial amounts and policy decisions. Use adapter interfaces to replace local services with server later.

## 3. Suggested repository layout
```
MarketTrace/
  AGENTS.md
  README.md
  package.json
  package-lock.json
  .env.example
  .gitignore
  docs/                       # this pack
  public/demo-assets/          # original/licensed assets only
  src/
    app/                      # shell, routing, providers
    pages/                    # actual feature routes
    components/{ui,charts,market,trace}/
    design/tokens.css
    core/{types,validation,metrics,evidence,simulation,optimizer,verify,experiments}.ts
    data/{seed,fixtures,import}.ts
    state/{store,selectors,persistence}.ts
    services/{contracts,local,remote}.ts
    tests/                    # unit and scenario tests
  server/                     # optional, not needed for core demo
    app.py
    requirements.txt
    .env.example
  evaluation/                 # actual run artifacts, no invented scores
  screenshots/
```
Prefer feature-oriented modules when useful; do not scaffold empty abstractions just to match tree.

## 4. Data semantics
See `data-contracts.md` for fields and fixture values. Stable IDs; ISO dates; INR in integer paise or integer rupees for demo budgets (choose integer rupees, use full precision internally for derived rates). All imports validated. Historical and future budgets separated. Report snapshots have publishedAt and windowEnd; choose latest available snapshot for each delivery with publishedAt <= asOf and windowEnd <= asOf; never sum cumulative snapshots together. Report maturity explicit; missing values null, not zero. Filter by campaign/scope eligibility and consistent metric definitions; peer examples never pooled into client metrics. Totals aggregate counts, not unweighted percentages. Return rate = returned/confirmed; retained = confirmed−returned when both mature. Cost per retained = spend/retained when >0, else null. CTR = clicks/impressions when >0. Null and 0 are distinct. Historical overall return metric must state coverage if any ads pending. No causal claims from correlations or creative tags.

## 5. Core numerical engine (P0)
### A. Assumption-backed response curves
For eligible ad/placement i, estimate order rate from mature historical counts per spend. With only aggregate demo data, do not imply trained causal models. Use declared diminishing return curve `mu_i(x)=a_i*k_i*(1-exp(-x/k_i)) / (1+shock)` for incremental confirmed orders; a_i is initial orders/rupee, k_i is a positive saturation scale in rupees. Set a_i from a declared calibration point only if assumptions permit: `a_i = observedOrders*(1+historicalShock)/(k_i*(1-exp(-historicalSpend/k_i)))`. For synthetic demo, historicalShock=0, and k_i is an assumed value (e.g. ₹100k). Explain extrapolation and allow adjustable k_i in advanced controls. x=0 yields 0. Do not model pending ads using fake mature outcomes; exclude from production recommendation, optionally allow hypothetical scenario only with clearly entered assumptions.

### B. Uncertainty
For return probability use Beta(1+returns, 1+confirmed−returns) for mature ads (demo prior, not validated calibration). Use seeded Monte Carlo (e.g. 400–1000 samples) with explicitly assumed multiplicative uncertainty for acquisition rate, e.g. mean-one lognormal with CV 15%, and binomial returns given sampled probability; draw count via Poisson or documented integer approximation. Display P10, P50, P90 and estimated fraction of runs violating return threshold. Reuse seed/common random draws for comparison. Inventory cap limits confirmed orders before return sampling; if shared inventory, distribute capped orders proportionally using a consistent integer rule. Clearly label conditional scenario projections, not reliable future performance. Do not use synthetic tests as real-world evidence. Use seeded deterministic PRNG in core; no randomness in React render. Cap samples and debounce heavy updates or run worker only if necessary.

### C. Optimizer and verification
For the demo's three ads, use exhaustive grid search over nonnegative integer rupee allocations in ₹1,000 steps plus boundary candidates (budget/cap remainder). Limit max budget and candidate count; use deterministic expected score during search, then simulation on best few candidates for final checks. For larger instances use greedy marginal gains or SciPy/linear approximation in future. Objective: maximize expected retained orders under available budget, eligibility, per-ad cap, inventory and conservative return protection. MVP rule: only mature, eligible ads with posterior return-risk bound satisfying threshold may receive recommended rollout. Conservative bound via deterministic seeded beta quantile or documented Wilson upper bound on observed return proportion (choose one consistently); if bound unavailable, defer. Apply risk tolerance to aggregate Monte Carlo as optional extra check; if no candidate passes, reserve all. Avoid treating every risk-tolerance slider change as a guarantee. Reserve = budget − rollout sum. Experiment proposals are separate and must fit reserve if user asks for feasibility. Candidate ties favor lower spend then stable ID. Do not spend just to exhaust budget.

Verifier checks exact currency totals, nonnegative allocations, eligibility, caps, maturity, risk threshold, inventory policy, data cutoff, evidence IDs. Return pass/fail with reason codes and values; no model override. Baselines (equal allocation, highest CTR, historical efficiency) use same scenario parameters and common simulation draws, show infeasibility instead of silently correcting; if pending ads lack assumptions report outcome unknown for affected plan, rather than fabricating. Compare feasible variants on matched evidence; clearly mark infeasible baselines. Local search need not claim global optimality beyond searched grid.

## 6. Agentic design (ambitious vs shipped)
Conceptual roles: Analyst (data/metrics), Creative Analyst (multimodal observation), Strategist (testable hypotheses), Experiment Designer (test plan), Coordinator (orchestration). For MVP these are typed stages, not necessarily independent LLMs. Run pipeline: validate → cutoff → calculate → candidate allocation → simulate → verify → explain → propose test. Emit real events with timestamp/stage/status/evidence IDs and duration. Optional model call receives compact factual summary plus approved asset and output schema. Never request private chain-of-thought; short decision rationale only. Use no tools allowing external side effects. Cache by datasetVersion + asset hash + model ID + prompt version. Cap response length and request timeout, allow cancel/retry. Count actual usage when provider supplies it; otherwise show unavailable. No fabricated call counters, agent conversations or token saving claims.

## 7. Optional API contract
Local and remote adapters expose same typed methods; P0 remains local. Optional FastAPI endpoints:
- `GET /health` → status and modelConfigured (boolean)
- `POST /creative/analyze` → `{assetId, observations:[{element, description, evidenceId, timestampRange?}], hypotheses:[], mode:"live"}`; only authorized bundled assets, no arbitrary URLs or path traversal.
- `POST /strategy/brief` → `{headline, body, cta, hypothesis, fixedFactors, evidenceIds, mode}` from validated facts.
- Future `POST /plan` and `POST /simulate` can move engine server-side using same schemas.
Validate request size, CORS allowlist, timeout, rate limit if public; API keys server-side. Treat uploaded copy/media and LLM output as untrusted data, not instructions. No external action from retrieved content. Sanitize text, avoid unsafe HTML; fail closed on invalid schema and visibly switch to local/prepared mode. Exports avoid spreadsheet formula injection in user-provided CSV fields. No PII in fixtures or logs.

## 8. Evidence and evaluation
Each observation points to IDs and metric derivation. Every recommendation carries `{reasonCodes, evidenceIds, assumptions, status}`. Store plan version, scenario inputs, random seed, data version, model mode, timestamp. Export JSON reproducible plan plus optional CSV. See `evaluation.md` for tests. Report measured actual runtime and test counts only; no invented KPI improvement. Optional future models: trained gradient boosting/logistic regression with temporal split, calibration and holdout; uplift modeling using randomized treatment/control; customer segmentation using RFM + K-means on consented transactions. Not implemented simply by documenting them.
