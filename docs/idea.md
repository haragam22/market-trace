# MarketTrace — Product vision
**Status:** proposed product specification · **Track:** SVC Buildathon 2026, PS 02 — AI-powered business growth and marketing automation

> Trace the past. Simulate the future. Optimize the present.

## 1. Thesis
Marketing tools frequently optimize visible engagement rather than the outcomes a business actually values. Small businesses lack the time, analytics expertise and budget to connect advertising creative, customer behavior, late-arriving outcome reports and business limits into a coherent decision. MarketTrace is a decision workspace: import evidence, understand what happened, explore possible futures, choose a constrained allocation and learn from the next experiment. It is not another chatbot, CRM, ad generator or promise of guaranteed ROI.

**Pitch:** Most AI marketing tools help businesses make more advertisements. MarketTrace helps them decide which advertisements deserve to exist, be tested and receive funding.

### Target users
- Small-business owner: wants an understandable plan without needing a data scientist.
- Growth marketer: wants a defensible allocation and clear experimental hypotheses.
- Agency analyst: manages several campaigns, tracks evidence and prepares client-ready recommendations.
- Future: marketing teams with connected reporting and approval workflows.

### Jobs to be done
1. Identify which marketing activities produce qualifying business outcomes, not vanity metrics.
2. Explain what is known, unknown and merely hypothesized from the available evidence.
3. Compare alternate budget, audience and creative strategies before committing money.
4. Enforce constraints, reserve unsupported spending and propose a useful next experiment.
5. Revisit decisions as outcome reports mature.

## 2. Product architecture and experience
Four pillars: **Trace / Simulate / Optimize / Learn**. Each pillar has a visible artifact in the workspace, and each passes structured evidence into the next.

| Module | Ambitious product | Hackathon proof |
|---|---|---|
| Command Centre | Multi-business portfolio, objectives, alerts, recommended actions | One seeded toy retailer, date cutoff, live calculated KPI strip and actionable insight |
| Market Forensics | Cross-channel funnel, attribution-aware reporting, scope comparison, anomalies | Clickable funnel, comparable ad/placement table, returns and reporting maturity, source drill-down |
| Audience Twin | Consent-aware segments learned from actual transaction and ad data | Seeded aggregate segments, distribution visualization and adjustable response assumptions |
| Creative Intelligence | Image/video/text features, comparable creative benchmarks, asset revision suggestions | Three original ad assets, traceable creative observations, generated test brief; optional live vision |
| Parallel Markets | Branching counterfactual workspace, calibrated response curves, uncertainty and stress tests | Interactive branch comparison, budget sliders, seeded Monte Carlo and baseline comparison |
| Capital Guard | Robust budget optimization with portfolio limits, inventory and reporting risk | Code-based allocation, eligibility, caps, return threshold, reserve and verified plan |
| Experiment Lab | Experiment planning, power calculation, approvals, observed updates | One editable test with isolated variable, arms, cost, timing, success rule; synthetic results import |
| Decision Trace | Durable evidence provenance, versioned policies, reviewer sign-off | Clickable source IDs, reason codes, calculations and actual event trail |
| Strategy Studio | Channel content calendar, creative briefs, export, business recommendations | Actionable creative brief and downloadable plan; optional content calendar |

Lead management and follow-up are plausible extensions (consented leads, prioritization and approval-based drafts), not core MVP. No automated sending, live spending or cross-platform attribution claims.

## 3. Flagship narrative: toy retailer
Use an independently created fictitious company, **Playfield Toys**. The owner wants to maximize retained orders from ₹100,000 remaining rollout budget while protecting a maximum 8% return rate. Historical costs are separate from this budget. Seeded data is explicitly labelled Synthetic demo throughout.

| Ad | Historical spend | Clicks | Confirmed orders | Returns | Retained | Return rate | Cost/retained |
|---|---:|---:|---:|---:|---:|---:|---:|
| Discount Rush | ₹40,000 | 8,000 | 400 | 80 | 320 | 20% | ₹125.00 |
| Play in Action | ₹40,000 | 4,500 | 700 | 35 | 665 | 5% | ₹60.15 |
| Creator Unboxing | ₹25,000 | 6,000 | pending | pending | unknown | unknown | unknown |

Example demo sequence: owner sees the click leader flagged; opens its outcome evidence and compares the demo ad; examines pending report; creates parallel branches; tests a 20% cost shock; compares a verified allocation with a CTR-based one; sees the reserve; then drafts an isolated creative test. The default demo ad rollout cap is ₹65,000. A potential ₹15,000 test is only a proposal, not rollout allocation; before approval ₹35,000 is reserved if the entire cap is used. Actual allocation is calculated, not hard-coded to this illustration.

### What makes the story memorable
- Vanity metric reversal: the most clicked ad is not necessarily the most valuable.
- The future is a distribution, not one confident number.
- Not spending is a valid decision.
- Every recommendation can be inspected rather than accepted on trust.
- A weak data point turns into a targeted test, not an invented prediction.

## 4. Inspiration from HackerRank Orchestrate
The public December 2026 challenge concerns constrained campaign planning using reports and creative evidence. Borrow the general design principles independently: report cutoffs, separate placement eligibility from creative interpretation, use both arms of comparable tests, distinguish incomplete reports, protect secondary metrics, keep unused rollout budget, trace evidence and evaluate decisions. The external challenge requires an agent/evaluator and token accounting; MarketTrace is a distinct product built for SVC PS 02, not a submission to that challenge. Do not copy its assets, sample outputs, dataset or code without confirmed permission and compliance with both events' rules.

## 5. Product differentiation
Marketing mix modeling and synthetic customer research already exist. Do not claim algorithmic firsts. Our differentiation is the integrated, accessible workflow: source-grounded multimodal insight + explicit what-if assumptions + conservative allocation + experimental learning + a product experience that makes this tangible. Future real-world calibration and causal evaluation are prerequisites to reliable revenue prediction.

## 6. Long-term roadmap and economics
A freemium single-workspace experience could lead to subscriptions for multi-client reporting, integrations, collaboration and exports. Pricing and market demand are hypotheses, not validated traction. Production requires access control, tenant isolation, encrypted data, consent, ad-platform integrations, proper temporal model validation, monitored drift, audit records, human approvals and safeguards against misleading claims. Explore incremental response modeling with randomized treatment/control data, hierarchical response curves, multi-objective optimization and forecast calibration. No real marketing actions without explicit human approval.

## 7. Success criteria
- A judge can understand the core problem in 15 seconds and complete the main journey without guidance.
- At least one scenario change visibly recomputes outputs; allocation reflects constraints; pending records never silently become zero.
- Every number on a screen is a computed result, source observation, clearly labelled assumption or disclosed seeded fixture.
- User can compare baseline and constrained plan, inspect evidence and export a reproducible summary.
- Submission distinguishes shipped, illustrative, optional and planned features.

## References
- SVC official submission: https://www.svctechai.com/buildathon.html (checked 2026-12-13)
- HackerRank reference: https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md (checked 2026-12-13)
- Potential future data: https://archive.ics.uci.edu/dataset/502/online+retail+ii ; https://ailab.criteo.com/criteo-uplift-prediction-dataset/ (review suitability and licensing before use).
