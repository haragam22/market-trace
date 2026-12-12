# MarketTrace — SVC Buildathon jury document blueprint
**Internal draft / not submission-ready.** Convert to PDF or DOCX only after implementing the MVP. The official page requires one document, max 10 MB, covering the 12 sections below, plus public GitHub repository with source, README, dependency file and no secrets. Confirm deadline and submission availability independently. Source: https://www.svctechai.com/buildathon.html (checked Dec 13, 2026). Replace all bracketed placeholders with actual facts or delete unsupported claims.

## 1. Project Overview
MarketTrace — AI-powered marketing intelligence and decision workspace. PS 02: business growth and marketing automation. The platform helps businesses investigate historical marketing evidence, compare hypothetical strategies, and decide how to allocate budget under explicit constraints. It combines an accessible visual workspace with deterministic statistical computing and optional AI creative interpretation. [Insert team, public repository, deployment, demo links; state shipped modes.]

## 2. Problem Statement
Clicks and impressions do not necessarily translate into retained or profitable orders. Business owners face delayed reporting, ambiguous creative comparisons, constrained budgets and unclear next actions. Existing marketing tools may require expertise or focus on creating content rather than justifying spending. Our objective is to make evidence-backed campaign planning accessible, with transparent uncertainty and business-specific guardrails.

## 3. Proposed Solution
Trace / Simulate / Optimize / Learn. Describe actual user journey: select campaign, inspect comparable performance and missing reports, branch alternative strategies, compute constrained plan, verify evidence, propose experiment. Add concise example of Playfield Toys labelled synthetic, including click leader and return-risk reversal. Distinguish implemented features from conceptual extensions. [Insert 1-page user journey figure.]

## 4. System Architecture
Use the implemented version of technical.md architecture diagram, not the full aspirational architecture unless clearly labelled. Show shared state, data/metrics, response model, simulator, optimizer, verifier and UI. Optional AI adapter only if built. Explain that code owns budgets and constraints; model output is advisory. [Insert rendered diagram and actual module mapping.]

## 5. Technologies and Tools Used
List only actual dependencies and versions from lockfile/requirements, explain local-first decision and visualization stack. [Insert stack table, deployment platform, AI provider/model if used.]

## 6. Implementation Methodology
Explain ingest/validation, reporting cutoff, mature/pending status, metric calculations, scenario assumptions, deterministic search, evidence trace and experiment design. Cite key source files. Add baseline comparison and real evaluation outputs, including failed tests if any. [Insert actual test results, run command and measured performance.]

## 7. AI/ML Model Details
Explain shipped methods: conditional diminishing-return response curve, uncertainty distribution, seeded simulation and policy-constrained allocation, if implemented. Define inputs, output, priors/assumptions, limits and metrics. If optional live multimodal LLM used, give model, input schema, provenance, failure handling and actual usage. If not, state prepared observations and deterministic explanations; no claim of trained classifier or validated predictions. Include comparison against baselines under identical synthetic assumptions. [Insert actual model formulas and measured results; no unsupported improvement percentage.]

## 8. Dataset Information
Document independently created Playfield Toys fixtures, schema, date coverage, sample counts, fields and limitations. Mark data synthetic. Credit HackerRank Orchestrate as conceptual inspiration (https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md); do not imply affiliation or use of its dataset. Any external data actually used requires exact source, license, preprocessing, validation split and purpose. No PII.

## 9. API Integrations
List actual API endpoints, request/response and secret handling, or explicitly state core runs in-browser with no external API. Describe optional adapter only if shipped. External advertising integrations are future enhancements, not live.

## 10. Screenshots of the Application
Use actual deployed application screenshots: (1) command centre, (2) forensics and evidence, (3) Parallel Markets before and after slider change, (4) verified plan and reserve, (5) creative/experiment if implemented. Captions explain what each screen demonstrates. Synthetic/estimated labels visible. Prefer 12–16 pages overall if useful, not padding; compress images and verify <10 MB. Do not use generated mockups as implementation screenshots.

## 11. Challenges Faced
Replace anticipated challenges with real challenges: e.g. data cutoff consistency, uncertainty semantics, responsive branch map, offline fallback, budget precision, time constraints. Describe what was done and what remains unresolved. Do not invent events or performance measurements.

## 12. Future Enhancements
Real calibrated response models, randomized incrementality tests, consented transaction segmentation, multi-client workspaces, live reporting integrations, human approval and audit, experiment lifecycle, privacy/security. Include limits of current synthetic demo and next validation step. No guaranteed revenue improvement.

## Submission and presentation checklist
- [ ] Correct PS 02 title and team details; one submission per team.
- [ ] Public GitHub URL tested in signed-out browser; README has setup, feature status, demo limitations, data provenance; dependency lockfile and .env.example present.
- [ ] PDF/DOCX includes all 12 sections, <10 MB, no placeholders, links work, actual screenshots.
- [ ] Deployment/demo video optional additions; if included, test links and video.
- [ ] No copied restricted assets, passwords, API keys or false claims.
- [ ] Confirm upload and save confirmation number.

## 100-second demo script (adapt to actual features)
0–12s: “This toy retailer has ₹1 lakh to spend. Its most-clicked ad looks like a winner — until we look at returns.” Show command centre.
12–30s: open forensics, compare retained orders and return rate, show incomplete report and exact evidence.
30–62s: open Parallel Markets, compare CTR and optimized branches, adjust budget or cost shock, show uncertainty changing. Explain projections use explicit synthetic assumptions.
62–80s: verify constraints, show reserved money and reason for refusing unsafe rollout.
80–95s: propose an isolated creative test and export evidence-backed plan if shipped.
95–100s: “Trace the past. Simulate the future. Optimize the present.”
