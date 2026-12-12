# AGENTS.md — MarketTrace

## Mission
Build a stunning, functional frontend-first marketing intelligence MVP for SVC Buildathon PS 02. Product vision is ambitious; implementation is deliberately narrow. Optimize for a compelling judge journey, correct computed results and reliable demo, not feature count. Never misrepresent fixtures, simulation, prepared outputs or optional AI as production-validated intelligence.

## Read before coding
- `docs/idea.md` — product, scope, narrative and differentiation.
- `docs/design.md` — design tokens, layouts, interaction contracts and visual quality gates. Primary frontend authority.
- `docs/technical.md` — architecture, numerical engine, security and optional backend.
- `docs/data-contracts.md` — authoritative fixture/field semantics and expected values.
- `docs/implementation.md` — time-boxed phase gates, scope cuts and submission sequence.
- `docs/evaluation.md` — test requirements; run and report actual results.
- `docs/submission.md` — jury document blueprint, not final submission.

## Build rules
1. React/TypeScript/Vite/npm; static local-first app. Shared typed state and selectors, one source of truth. Keep runtime lightweight.
2. Ship Command Centre, Forensics, Parallel Markets and Decision Trace first. The branching scenario canvas is the hero. Make primary actions work; cut unfinished features rather than fake them.
3. Code calculates all metrics, simulations, allocations and constraints. Missing is null, not zero; enforce report cutoff, caps, eligibility, reserve, conservative return limits. Use seeded simulation; baseline may be infeasible but never recommend invalid plans.
4. Label synthetic dataset, conditional estimates, assumptions, prepared suggestions, pending reports and actual live AI modes distinctly. No fabricated traces, tokens, real-world improvement or private chain-of-thought.
5. Optional server/LLM only after core works; never expose keys in client, git or logs. Local fallback must be functional. No real advertising actions. Original/licensed assets and no reused competition data without permission.
6. Follow design tokens, responsive layouts, keyboard and reduced motion. No generic repetitive dashboard or gratuitous motion. Check 1440×900 and mobile.
7. Keep docs in sync with implementation. Add dependency file, README, .env.example and actual evaluation before submission. Use small commits; do not push or submit without owner authorization.

## Initial task for coding agent
Inspect repo, identify existing code or scaffold minimally, implement Phase 0 and Phase 1, run build, then proceed to Phase 2. Do not produce an empty scaffold or a design-only mockup. If a requested feature cannot be finished, document status and preserve the working demo. Verify build/tests after changes and summarize actual changes and limitations.
