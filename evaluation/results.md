# Local evaluation

Windows, Node 24.11.0, synthetic-v1, seed 42, 500 draws. The Phase 1 and Phase 2 TypeScript and Vite production builds passed.

The default model selected ₹65,000 for Play in Action and reserved ₹35,000. Simulated retained orders were 798 / 953 / 1,148 at P10 / P50 / P90. The conditional violation fraction was 1%. Equal split includes an immature report, so its estimate is unavailable. The click-leader baseline exceeds the Discount Rush cap and Wilson return ceiling.

The browser journey changed the rollout budget to ₹80,000, duplicated the optimized branch, edited Play in Action to ₹50,000, reloaded, verified the saved branch and downloaded its JSON. Production preview served direct routes. Screenshots in `screenshots/` cover Command Centre and Parallel Markets at 1440×900 and 390×844. Neither mobile view had horizontal body overflow.

Tests run with `npm test`. They cover weighted evidence, pending and future snapshots, zero denominators, caps, eligibility, budget boundaries, risk rejection, inventory, seeded reproducibility and cost shocks. The fixture validator also checks counts and joins. Imports, experiments, deployment, validation against real outcomes and independent usability evaluation are outside this build.

Final numerical and fixture-validation run: six tests passed, zero failed.

## Expanded release

Seven of seven test groups passed. The seventh verifies experiment arm costs, one-time production spend and reserve feasibility. Browser checks exercised creative selection, prepared suggestion, proposal saving and illustrative segment selection. At 20% acquisition shock the default branch median fell from 953 to 794. The 15 December report for Creator Unboxing contains 304 retained orders.

Median timings over 21 local Node calls on the default fixture: simulation 1.154 ms, optimization 1.399 ms, verification of an existing result 0.001 ms. These timings exclude rendering. Historical-efficiency baseline (all capital on Play in Action) had P50 1,261 and failed the cap. Click-leader baseline had P50 604 and failed policy. Equal split had unknown outcomes. Real AI calls: zero.

Release revision dd1e644 was cloned into a clean temporary directory. npm ci --offline, npm test (7/7) and npm run build passed using the existing npm package cache. All seven direct routes rendered at both acceptance viewports, with zero horizontal-overflow findings across 14 checks. After loading the app, a simulated network disconnect still allowed navigation and verification. Cold offline reopening requires a local static server. The final jury PDF was rendered, inspected as seven pages, and checked for selectable text, all twelve sections and size below 10 MB.

## Competition refinement

The production build passed and all eight automated test groups passed. The new group checks the exact Unicode rupee and em dash. The numerical engine is unchanged. Browser checks found no mojibake or horizontal body overflow on any of seven routes at 1440�900 and 390�844. All seven direct paths returned HTTP 200 in the static preview. Acceptance also exercised reduced motion, nested lineage, a pending comparator, persisted custom spending, verification, JSON export and experiment proposal saving.

The optional server returned a real Ollama qwen3:0.6b inference to the browser. For the incomplete-evidence question, the eligible source was Creator Unboxing, D-03 / O-03, with pending outcomes. The static-only build displayed its unavailable state and retained the ledger. No public deployment URL was verified. Ten screenshots were regenerated or captured for this revision. The redesigned nine-page jury report uses actual screenshots and covers the twelve competition sections.
