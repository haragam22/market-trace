# MARKETTRACE.

> **The future of marketing is not more content. It is better decisions.**
>
> Trace the past. Simulate the future. Optimize the present.

**SVC Buildathon 2026 · Problem Statement 02 — AI-Powered Business Growth & Marketing Automation Platform**

**Product category:** Marketing decision intelligence / agentic marketing workspace  
**Team:** {{TEAM_NAME_AND_MEMBERS}}  
**Public repository:** {{PUBLIC_REPO_URL}}  
**Live experience:** {{DEPLOYED_URL_OR_REMOVE}}  
**Product walkthrough:** {{DEMO_VIDEO_URL_OR_REMOVE}}  
**Submission revision:** {{COMMIT_SHA_AND_DATE}}

<!-- INTERNAL AUTHORING CONTRACT — strip this comment and all internal notes before PDF export.
This file is a judge-facing master manuscript, deliberately ambitious in product vision and conservative about implementation claims. Development is underway in Codex and the actual repository has not been audited here. {{...}} tokens require actual repo evidence; never render them in final PDF. Text describing the product uses intended workflow language, not proof that a feature has shipped. Before export, check each claim against the running application; change to planned/prototype wording or remove if necessary. Do not treat target metrics, example budgets, mockups or expected test outcomes as measured results. The twelve numbered sections below follow the official order. Appendices are optional; remove if they dilute the story. Maintain persistent synthetic-data labels. Use the actual implementation rather than forcing code to match this manuscript. -->

---

## 1. Project Overview

### A decision engine for the next marketing rupee

A business can spend thousands on an advertisement, attract thousands of clicks, and still be worse off. The problem is not a shortage of content-generation tools. It is the difficulty of connecting creative decisions, customer response, financial constraints and incomplete evidence into one defensible next action.

**MarketTrace is designed as a visual marketing intelligence workspace that turns fragmented campaign evidence into alternative future strategies, evaluates those strategies under uncertainty, and produces an explainable allocation of marketing capital.** Its ambition is to bring the discipline of a financial risk terminal and the accessibility of an interactive simulator to businesses that cannot afford a dedicated growth analytics team.

Rather than offering a single opaque AI recommendation, MarketTrace introduces a four-stage decision loop:

| TRACE | SIMULATE | OPTIMIZE | LEARN |
|---|---|---|---|
| Discover what the evidence actually says. | Rehearse alternative strategies before spending. | Allocate capital while respecting business limits. | Convert unanswered questions into experiments. |

The interface is the intelligence delivery mechanism: a business owner should be able to see a decision branch change, inspect why a campaign was rejected, and understand which assumptions drive the result without reading code or prompting an AI repeatedly.

**The defining distinction:** a content assistant answers “What should we publish?” MarketTrace addresses the upstream question: “What is worth creating, testing or funding, and why?”

### The product in one minute

A retailer has ₹100,000 available for its next campaign. The most-clicked advertisement appears to be a success. Yet its return rate is 20%, above the owner's 8% limit; a less-clicked product demonstration has a 5% observed return rate. A third campaign has not reported its outcomes. The retailer needs a decision that respects all three facts.

MarketTrace's flagship workflow makes this conflict visible, constructs competing budget plans, simulates conditional results, checks constraints and explains when preserving cash is more defensible than spending it. This demonstration uses a fully independent, synthetic retailer case study, not a claim about measured commercial outcomes.

### Product at a glance

| Dimension | Description |
|---|---|
| Primary user | Small-business owners, growth marketers and marketing agencies |
| Input | Campaign delivery and outcome evidence, creative assets, business objectives, explicit assumptions |
| Output | Evidence-linked action plan, scenario comparison, budget allocation, risk assessment and experiment brief |
| Core principle | No unsupported number becomes a decision merely because an AI generated it |
| Interaction model | Visual-first, branching, inspectable, human-controlled |
| Product ambition | An accessible marketing decision operating system for smaller businesses |
| Prototype status | {{ACTUAL_SHIPPED_FEATURES_AND_MODES}} |

**Figure 01 — Product hero:** {{SCREENSHOT_COMMAND_CENTRE}}. Use the actual application at a clean desktop viewport; let the interface establish product credibility before the technical explanation.

## 2. Problem Statement

### The gap between marketing activity and business value

Digital marketing produces abundant signals: impressions, click-through rates, conversions, creative engagement, sales and returns. These signals are not interchangeable. High engagement may coexist with low retained orders. Campaign reports may arrive at different times. A seemingly profitable strategy may violate a return threshold, inventory limit or affordability constraint. A model that ignores these differences can recommend spending on the wrong objective.

Small businesses face five connected decision failures:

| Failure | Typical symptom | MarketTrace design response |
|---|---|---|
| Vanity-metric optimization | Choose the most-clicked ad regardless of returns | Objective-aligned outcome metrics |
| Fragmented evidence | Creative, delivery and order reports are separated | Source-linked campaign forensics |
| Delayed information | Pending outcomes are treated as zero or silently guessed | Reporting maturity and as-of cutoff |
| Unbounded recommendations | Spend the entire budget even without adequate evidence | Policy-constrained allocation and explicit reserve |
| Trial-and-error learning | Change multiple variables without knowing what worked | Controlled experiment proposals and feedback |

### The official challenge

MarketTrace addresses SVC Buildathon PS 02, **AI-Powered Business Growth & Marketing Automation Platform**, concentrating on business analytics, AI campaign strategy and marketing content recommendations. It treats campaign generation as a downstream consequence of intelligence rather than the entire product. Lead management, consent-aware scoring and follow-up are adjacent expansion opportunities, not necessary claims about this prototype.

### Formal problem

Given available campaign evidence at time \(t\), remaining budget \(B\), business constraints \(C\), and a declared response model \(M\), identify a feasible allocation and next experiment that improve the chosen objective **within the model**, while accounting for uncertainty and refusing unsupported recommendations.

The solution must distinguish observed evidence, derived metrics, assumptions, conditional projections and unknown values. A future campaign outcome is not an observed fact. A historical correlation is not proof of causality.

### Why it matters commercially

The proposed product converts marketing analysis into a decision workflow that can be repeated every reporting cycle. A retailer can examine a year-end promotion; an agency can defend its recommended spend; a growth team can isolate a creative experiment. The envisioned benefit is less blind trial-and-error and more accountable experimentation. Actual savings, adoption and revenue impact require prospective validation.

## 3. Proposed Solution

### The marketing decision operating system

MarketTrace unifies seven complementary surfaces around a single shared decision state. Each surface is intended to contribute evidence or an action to the same workflow, rather than function as an isolated dashboard.

| Product surface | Ambitious capability | Actual prototype evidence |
|---|---|---|
| **Command Centre** | An executive brief: business objectives, campaign health, risks and recommended next actions | {{COMMAND_CENTRE_STATUS_AND_EVIDENCE}} |
| **Market Forensics** | Investigate where performance diverges, compare reporting windows, follow metrics back to source records | {{FORENSICS_STATUS_AND_EVIDENCE}} |
| **Parallel Markets** | Branch competing future strategies, stress-test assumptions, compare distributions | {{SIMULATION_STATUS_AND_EVIDENCE}} |
| **Capital Guard** | Select feasible spending, enforce caps and risk policy, reserve unsupported funds | {{OPTIMIZER_STATUS_AND_EVIDENCE}} |
| **Audience Twin** | Data-grounded aggregate segment models, adjustable assumptions and response scenarios | {{AUDIENCE_STATUS_AND_EVIDENCE}} |
| **Creative Studio** | Inspect image, video and copy features, map observations to performance evidence, propose creative hypotheses | {{CREATIVE_STATUS_AND_EVIDENCE}} |
| **Experiment Lab + Decision Trace** | Propose controlled tests, record decisions and expose the evidence and checks behind recommendations | {{EXPERIMENT_AND_TRACE_STATUS_AND_EVIDENCE}} |

### Parallel Markets: the signature interaction

Conventional reports show one history. MarketTrace is designed to make alternative futures tangible. A user starts from a shared market state, creates branches, applies a strategy to each, and compares outcomes under a consistent set of assumptions.

- **Baseline:** distribute the budget evenly.
- **Engagement-first:** prioritize the highest click-through rate or click-volume leader (explicitly define the rule used).
- **Evidence-first:** favor historical retained-order efficiency.
- **MarketTrace:** optimize an explicit objective under eligibility, maturity, spend and risk constraints.
- **Custom future:** change the cost shock, budget, inventory or return threshold; recompute and inspect the consequences.

A branch is a versioned scenario, not a decorative graph node. Its state includes inputs, model assumptions, random seed where applicable, allocations, estimates and policy checks. The ambition is to let decision-makers explore alternatives without overwriting their original plan.

**Figure 02 — The branching future:** {{SCREENSHOT_PARALLEL_MARKETS}}. Show multiple competing branches and the active scenario's assumptions and results. Use a genuine screenshot; demonstrate the before/after interaction in the video or a paired figure.

### The flagship case: Playfield Toys

Playfield Toys is a fictitious retail business with a synthetic year-end campaign. The owner wishes to maximize retained orders, has ₹100,000 remaining, and sets an 8% maximum return-rate policy. Historical spend is separate from the remaining rollout budget.

| Historical campaign | Spend | Clicks | Orders | Returns | Retained | Observed return rate | Cost / retained order |
|---|---:|---:|---:|---:|---:|---:|---:|
| Discount Rush | ₹40,000 | 8,000 | 400 | 80 | 320 | 20% | ₹125.00 |
| Play in Action | ₹40,000 | 4,500 | 700 | 35 | 665 | 5% | ₹60.15 |
| Creator Unboxing | ₹25,000 | 6,000 | Pending | Pending | Unknown | Unknown | Unknown |

*Source: proposed independent synthetic fixture `synthetic-v1`; reconcile with actual repo before publication. These are constructed historical observations, not real retailer records.*

The interesting result is not that a chart highlights a winner. It is that three different decision states emerge from the evidence:

- **Reject:** Discount Rush exceeds the observed return policy despite leading by click count.
- **Consider:** Play in Action has stronger observed retained-order economics and a lower return rate; its rollout remains conditional on the implemented conservative checks and cap.
- **Defer:** Creator Unboxing lacks mature outcome data, so an evidence-backed rollout cannot yet be justified.

With a ₹65,000 rollout cap for Play in Action, the system may recommend up to that amount if the risk and objective checks pass. If it allocates exactly ₹65,000, the remaining ₹35,000 is reserved. An illustrative ₹15,000 test could be proposed separately, pending approval and verification; it is not an executed expense. The actual app output must replace this conditional example when presenting measured results.

This is the moment MarketTrace is designed to make memorable: **the best decision can be to spend less.**

### From intelligence to creative action

A campaign observation can become a specific creative hypothesis. Suppose a product demonstration appears more informative than discount-led copy. That comparison alone does not prove what caused the performance difference. MarketTrace's intended experiment workflow proposes a controlled change, such as testing a different opening hook while holding audience, offer and placement fixed. It defines a primary outcome, guardrail, reporting period and decision rule. The result can later be incorporated into a new version of the decision state.

### Competitive differentiation

Marketing mix models, AI ad generation and consumer simulations already exist. MarketTrace does not claim to invent these methods. The innovation is the product-level integration of source-aware forensics, accessible scenario exploration, explicit risk policy, creative hypotheses and experiment-driven learning into a coherent user journey.

| Capability | Content-generation-first workflow | Analytics-first workflow | MarketTrace product vision |
|---|---|---|---|
| Create marketing material | Primary | Secondary | Evidence-driven next action |
| Explain historical performance | Often dependent on supplied context | Primary | Source-linked investigation |
| Rehearse alternative spending | Not necessarily included | Varies by platform | Central interactive workspace |
| Represent incomplete evidence | Varies | Varies | Explicit decision state |
| Reserve rather than spend | Varies | Varies | First-class policy outcome |
| Turn uncertainty into a test | Often suggestions | Varies | Structured decision loop |

This is a conceptual comparison of workflow categories, not a measured feature comparison or superiority claim about named competitors.

## 4. System Architecture

### Designed for speed, inspectability and graceful degradation

The architecture separates the user experience from the numerical decision engine and optional AI services. This allows the interface to remain responsive, deterministic calculations to be independently tested, and live AI assistance to be added without allowing model-generated text to override business policy.

```mermaid
flowchart TD
    A[Campaign data and creative assets] --> B[Validation and reporting cutoff]
    B --> C[Metric engine and evidence index]
    U[Business objective and constraints] --> D[Shared scenario state]
    C --> D
    D --> E[Response model and scenario simulation]
    E --> F[Constrained allocation search]
    F --> G[Deterministic policy verifier]
    G --> H[Decision plan and source-linked rationale]
    C --> I[Creative observations and hypotheses]
    I --> J[Experiment proposal]
    H --> J
    J -. New outcome evidence .-> A
    H --> K[Interactive React workspace]
    D --> K
    J --> K
    L[Optional server-side multimodal model] -. Typed advisory response .-> I
```

**Figure 03 — System architecture.** Render this diagram as SVG for the final PDF, after editing it to match actual shipped components. Clearly identify conceptual or optional links in the legend; do not show a nonexistent service as deployed.

### Three architectural planes

| Plane | Responsibility | Design rationale |
|---|---|---|
| Experience | Shared workspace, navigation, branching scenarios, charts, evidence drawers | A judge can understand and explore the intelligence visually |
| Decision | Metrics, conditional response model, simulation, optimizer, constraint verifier | Numerical decisions are testable and reproducible |
| Advisory | Creative interpretation, hypotheses, explanations and experiment briefs | Language and visual reasoning enrich the workflow without controlling financial quantities |

### Agentic intelligence without agent theatre

The long-term system has a Coordinator, Market Analyst, Creative Analyst, Strategist and Experiment Designer. They operate on structured evidence and exchange typed artifacts, not unrestricted conversations. For a time-constrained MVP, the same responsibilities may be implemented as deterministic pipeline stages; independent LLM agents are only claimed where actually invoked.

| Responsibility | Artifact | Boundary |
|---|---|---|
| Coordinator | Objective, task state | Routes workflow, does not invent outcomes |
| Analyst | Metrics, maturity flags, evidence IDs | Calculates from validated records |
| Creative Analyst | Asset observations, hypotheses | Prepared or live mode disclosed |
| Strategist | Candidate interventions | Cannot alter the verified spend policy |
| Experiment Designer | Hypothesis, control/treatment, success rule | Proposes tests, does not execute campaigns |
| Verifier (code) | Pass/fail checks and reason codes | Final authority for supported recommendations |

**Actual architecture:** {{REPO_MODULE_PATHS_AND_IMPLEMENTED_DATA_FLOW}}. Include the commit hash, core file locations and whether each stage is local, server-side, prepared or live-assisted.

### Reliability, security and governance

The proposed core is local-first, so an AI provider outage need not disable scenario exploration. Optional AI requests are made through a server-side adapter with validated inputs and outputs, timeouts and explicitly labelled fallback behaviour. Creative content and imported text are untrusted data, not instructions. Financial values and policy decisions belong to code. No live advertising expenditure, automated outreach or external marketing side effect is part of the planned MVP. Document the safeguards actually implemented: {{ACTUAL_SECURITY_AND_FAILURE_HANDLING}}.

## 5. Technologies and Tools Used

MarketTrace's engineering approach deliberately prioritizes a fast, high-fidelity experience over unnecessary infrastructure. The local numerical core is designed to be deployable without a heavyweight ML service.

| Layer | Proposed technology | Actual dependency/version and purpose |
|---|---|---|
| Application | React, TypeScript, Vite | {{ACTUAL_FRONTEND_STACK}} |
| Design system | Tailwind CSS / accessible UI primitives / custom tokens | {{ACTUAL_STYLING_STACK}} |
| Visualization | Recharts / SVG / React Flow | {{ACTUAL_CHART_AND_GRAPH_LIBRARIES}} |
| Motion | Motion / Framer Motion / CSS | {{ACTUAL_MOTION_IMPLEMENTATION}} |
| Numerical intelligence | TypeScript functions, seeded PRNG, bounded search | {{ACTUAL_ENGINE_MODULES}} |
| Data and persistence | Structured fixtures, versioned local state | {{ACTUAL_DATA_AND_STORAGE}} |
| Optional backend | FastAPI / server-side model adapter | {{BACKEND_STATUS_OR_NOT_USED}} |
| Optional AI | Multimodal LLM with structured output | {{PROVIDER_MODEL_AND_MODE_OR_NOT_USED}} |
| Quality | Unit tests, build checks, browser tests | {{ACTUAL_TEST_TOOLS}} |
| Deployment | Static frontend, optional API | {{ACTUAL_DEPLOYMENT}} |

Use actual versions from `package.json`, lockfile and any backend requirements. Remove uninstalled tools. The technical argument is not the length of the stack: it is the coherent boundary between the interface, reproducible computations and AI assistance.

## 6. Implementation Methodology

### A. Evidence ingestion and reporting maturity

Campaign records, delivery measurements, outcome snapshots and creative assets are normalized into stable identifiers. Reporting cutoffs define what information is available to a decision. Cumulative snapshots must not be summed together, and late outcomes must not leak into earlier decisions. Unknown counts remain null; zero is a distinct, observed value.

Where implemented, evidence records retain source identifiers, dates, numerator/denominator pairs and the calculation used. Aggregate ratios use total counts rather than an unweighted average of per-ad ratios.

### B. Objective-aligned measurement

The case study uses retained orders rather than clicks as the primary outcome:

- Retained orders = confirmed orders − returned orders.
- Return rate = returned orders / confirmed orders.
- Cost per retained order = historical spend / retained orders.
- Click-through rate = clicks / impressions.

Rates with absent or zero denominators are undefined, not fabricated. Pending outcomes are excluded from mature-only aggregations; coverage must be stated. The synthetic case illustrates why a change in objective can reverse the ranking of campaigns.

### C. Scenario construction and allocation

A versioned scenario holds a budget, eligibility rules, caps, risk parameters, inventory assumptions, response model and seed. Candidate plans are constructed, evaluated and checked before a recommendation is issued. Alternative plans remain visible even when infeasible; the UI must not silently repair them or imply their outcomes are known when evidence is missing.

### D. Explainable decision artifacts

A decision plan is intended to include allocations, reserve, assumptions, scenario estimates, reason codes, verification results and evidence identifiers. The explanation should be reconstructable from those artifacts rather than relying on a persuasive free-form AI paragraph.

### E. Frontend as a functional intelligence surface

The product's visual design prioritizes a clear decision hierarchy: executive overview, evidence investigation, scenario exploration and action. The warm ivory/ink palette, violet scenario accents, precise typography and dark analytical canvas are proposed design choices; describe the final UI as built. Motion should reveal changes in state, not imitate processing. Charts, budget controls and scenario nodes must reflect the same shared numerical results. User-visible modes distinguish observed synthetic evidence, assumptions, estimates and prepared/live AI analysis.

### F. Verification and experimental evaluation

**Run actual tests before filling this section.** Evaluation measures whether the engine behaves correctly on known fixtures and edge cases; it does not establish real-world campaign uplift.

| Test family | Required demonstration | Actual outcome |
|---|---|---|
| Metric correctness | 320 vs 665 retained; 20% vs 5% return rates in default fixture | {{E01_ACTUAL}} |
| Reporting integrity | Pending values remain unknown; later snapshots excluded at initial cutoff | {{E02_E04_ACTUAL}} |
| Budget safety | Allocations and reserve reconcile; no negative or over-cap allocation | {{E05_E07_ACTUAL}} |
| Baseline comparison | Engagement-led and constrained alternatives show policy differences | {{E08_ACTUAL}} |
| Model response | Cost shock changes estimates; same seed reproduces results; quantiles ordered | {{E09_E10_ACTUAL}} |
| Edge cases | Inventory, undefined metrics, invalid import, unavailable AI, evidence references as applicable | {{OTHER_ACTUAL_TESTS}} |
| Product usability | Core journey works in a fresh browser; actual interactive states and links tested | {{BROWSER_TEST_ACTUAL}} |

Compare equal allocation, CTR-based allocation, historical efficiency and MarketTrace under matched assumptions. Include actual budget/allocations, reserve, expected retained orders, P10/P50/P90 if implemented, and constraint verdict. A baseline may legitimately be infeasible or have unknown outcomes. Record that explicitly.

| Strategy | Rollout allocation | Reserve | Expected retained | P10 / P50 / P90 | Policy verdict |
|---|---|---|---|---|---|
| Equal allocation | {{ACTUAL}} | {{ACTUAL}} | {{ACTUAL_OR_UNKNOWN}} | {{ACTUAL_OR_NA}} | {{ACTUAL}} |
| Engagement-first | {{ACTUAL}} | {{ACTUAL}} | {{ACTUAL_OR_UNKNOWN}} | {{ACTUAL_OR_NA}} | {{ACTUAL}} |
| Historical efficiency | {{ACTUAL}} | {{ACTUAL}} | {{ACTUAL_OR_UNKNOWN}} | {{ACTUAL_OR_NA}} | {{ACTUAL}} |
| MarketTrace | {{ACTUAL}} | {{ACTUAL}} | {{ACTUAL_OR_UNKNOWN}} | {{ACTUAL_OR_NA}} | {{ACTUAL}} |

**Evaluation provenance:** commit {{COMMIT}}, command {{TEST_COMMAND}}, test count {{PASSED_TOTAL}}, fixture version {{VERSION}}, seed/sample count {{SEED_SAMPLES}}, known failures {{FAILURES_OR_NONE}}, observed runtime/environment {{MEASURED_LATENCY_OR_NOT_MEASURED}}.

*Do not insert an improvement percentage unless it is computed from a comparable, feasible baseline and explicitly qualified as a conditional simulation result. Do not claim an unmeasured latency target was achieved.*

## 7. AI/ML Model Details

### Intelligence designed around evidence and uncertainty

The proposed architecture uses statistical computing for quantitative decisions and optional language/vision reasoning for interpretation. The initial synthetic fixture cannot support a validated causal forecasting model. Instead, it enables a transparent conditional simulation: if the declared assumptions hold, what outcomes and risks follow from a strategy?

The following model specification is the target design; reconcile every equation and method with the actual code before publication. If a model is not implemented, present it only in Section 12 or omit it.

### 7.1 Conditional response model

For eligible ad \(i\), a simple diminishing-return curve can represent expected confirmed orders at incremental spend \(x_i\):

\[
\mu_i(x_i)=\frac{a_i k_i(1-e^{-x_i/k_i})}{1+s}
\]

Here \(a_i\) is an initial order-rate parameter, \(k_i\) an assumed saturation scale in rupees, and \(s\) an acquisition-cost shock. A historical observation can anchor the curve at a declared spend point; with sparse aggregate data, the shape is an assumption rather than a learned causal response. Extrapolation should be limited and visible to the user.

### 7.2 Return risk and conditional uncertainty

For mature observed orders \(n_i\) and returns \(r_i\), a proposed Beta(1,1) prior yields a posterior return probability:

\[
p_i \mid r_i,n_i \sim \operatorname{Beta}(1+r_i,1+n_i-r_i).
\]

A seeded Monte Carlo simulation samples response uncertainty and return outcomes under the chosen model. Report conditional quantiles (P10, P50, P90), expected retained orders and, where implemented, estimated policy-violation frequency. These are model-dependent scenario summaries, not calibrated guarantees of the future.

**Actual implementation:** {{DISTRIBUTIONS_PARAMETERS_SEED_SAMPLE_COUNT_AND_LIMITATIONS}}.

### 7.3 Constrained capital allocation

The proposed decision objective is to maximize expected retained orders:

\[
\max_{x_1,\ldots,x_m}\sum_{i=1}^{m}\mathbb{E}[R_i(x_i)]
\]

subject to

\[
\sum_i x_i \le B,\qquad 0\le x_i\le c_i,\qquad x_i=0\ \text{for ineligible or unsupported rollout candidates}.
\]

Additional implemented conditions may include conservative return-rate bounds, inventory limits and aggregate risk tolerance. Here \(B\) is remaining budget, \(c_i\) the per-ad cap, and \(R_i\) the modeled retained-order count. Unspent capital is a legitimate result:

\[
\text{Reserve}=B-\sum_i x_i.
\]

A bounded grid search is sufficient for the small demo case; the chosen plan is optimal only within the evaluated candidates and modeled constraints unless a stronger property is proved. If no feasible candidate exists, the zero-spend plan remains available with an explicit explanation.

**Actual search and policy:** {{OPTIMIZER_METHOD_STEP_SIZE_RISK_RULE_AND_VERIFIER}}.

### 7.4 Creative and audience intelligence

The longer-term multimodal workflow extracts visible or textual attributes such as product demonstration, offer prominence, headline, call-to-action and opening hook. A model may propose hypotheses using those observations and comparable campaign evidence. It must not assign causal credit based merely on an image or copy description.

An Audience Twin is intended as an aggregate, consent-aware representation of response segments, not a collection of LLM-generated people presented as real consumer behaviour. The MVP may use labelled segment assumptions; genuine segmentation, uplift modeling and calibrated forecasts belong to later validation stages unless implemented and tested now.

**Actual AI mode:** {{MODEL_NAME_IF_LIVE_OR_PREPARED_MODE;INPUTS_OUTPUT_SCHEMA_FAILURE_BEHAVIOUR}}. If no live model is integrated, explicitly state that the prototype uses a statistical decision engine and prepared creative observations; do not claim model training, LLM calls or vision inference that did not occur.

### 7.5 Reproducibility and responsible use

The numerical results should be reproducible from the dataset version, reporting cutoff, scenario settings, algorithm configuration and seed. Model uncertainty and missing data are visible. Advisory AI does not authorize spending. A human remains responsible for real-world decisions. Report observed computation time and actual AI usage if measured; otherwise mark unavailable.

**Figure 04 — From evidence to decision:** {{ACTUAL_DIAGRAM_OR_SCREENSHOT_OF_DECISION_TRACE}}. Use a source-linked numerical derivation and one constraint decision as the example, not a decorative model architecture unrelated to the implementation.

## 8. Dataset Information

### Independent reproducible demonstration environment

The Playfield Toys fixture is deliberately constructed to test a commercially meaningful decision conflict: one high-engagement/high-return campaign, one lower-engagement/low-return campaign, and one campaign with delayed outcomes. It contains no real customer identities or personal contact details. The synthetic values are used to demonstrate correctness and inspectability, not real market accuracy.

| Dataset dimension | Proposed demo specification | Actual repository details |
|---|---|---|
| Business | Fictitious Playfield Toys | {{ACTUAL_BUSINESS_FIXTURE}} |
| Campaigns/ads | One campaign, three ad candidates | {{ACTUAL_COUNTS}} |
| Delivery data | Impressions, clicks, spend, scope, dates | {{ACTUAL_RECORD_COUNT_AND_SCHEMA}} |
| Outcome snapshots | Confirmed orders, returns, maturity, published date | {{ACTUAL_SNAPSHOT_COUNT_AND_COVERAGE}} |
| Creative assets | Independently authored or properly licensed assets | {{ACTUAL_ASSET_COUNT_AND_PROVENANCE}} |
| Cutoff | 12 December 2026; later snapshot optional | {{ACTUAL_CUTOFF_AND_DATE_RANGE}} |
| Privacy | No personal identifiers in synthetic fixture | {{ACTUAL_PRIVACY_CHECK}} |

### Data quality and provenance

Explain validation, missing-data handling, consistent metric units, joins, snapshot selection and data coverage actually implemented. Include stable IDs and a short schema diagram or table. If external data is used, document its exact source, license, permitted usage, preprocessing, train/validation/test split if applicable, and the role it serves. No external-data evaluation is implied by this manuscript.

### Conceptual inspiration

The public HackerRank Orchestrate December 2026 challenge *Are the Campaigns Working?* inspired the focus on constrained allocation, reporting maturity, creative evidence and experiment-aware reasoning. MarketTrace is an independently scoped submission to SVC PS 02. Do not claim any affiliation, participation result or reuse of HackerRank data/assets/code unless it actually occurred and permission and event rules have been confirmed.

**Source:** https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md

## 9. API Integrations

### A local-first core with modular external intelligence

The proposed numerical workspace can operate independently of external AI APIs. Optional creative interpretation and strategy generation can be routed through a validated server-side adapter. The purpose is graceful degradation, cost control and an uninterrupted judging experience.

| Integration | Purpose | Actual status and implementation |
|---|---|---|
| Local data/engine service | Metrics, scenarios, simulation, verification | {{ACTUAL_LOCAL_SERVICE}} |
| Model adapter | Optional creative observation / structured brief | {{ACTUAL_ENDPOINT_MODEL_OR_NOT_USED}} |
| Persistence | Versioned scenario storage and reset | {{ACTUAL_STORAGE}} |
| Export | Portable plan with inputs, assumptions and checks | {{ACTUAL_EXPORT_OR_NOT_USED}} |
| Advertising platforms | Future Google/Meta/etc. reporting integrations | Planned only unless verified live |

If there are actual API endpoints, specify method, path, request, response, auth, error behaviour, provider and model identifier. If none exist, say plainly: “The core prototype runs locally in the browser; no external API is required for its numerical workflow.” Do not claim an API integration based on a planned endpoint. Never publish API keys, tokens, credentials or private campaign data. Include `.env.example` with placeholders if configuration is needed.

## 10. Screenshots of the Application

### The product journey, told through real screens

This section is a curated visual narrative, not a collection of arbitrary screenshots. Capture the actual deployed or locally running app, ideally at the same desktop viewport, using clean synthetic demo data. Never substitute a generated design mockup for a shipped screen. Each figure must prove one interaction or product claim.

| Figure | Capture | Judge-facing caption (adapt to actual screen) |
|---|---|---|
| 05 — Command Centre | {{ACTUAL_SCREENSHOT_01}} | One decision workspace exposes the business objective and campaign signals that require attention. |
| 06 — Market Forensics | {{ACTUAL_SCREENSHOT_02}} | Click-count leadership is contrasted with retained orders and reporting maturity. |
| 07 — Parallel Markets | {{ACTUAL_SCREENSHOT_03}} | Competing strategies are represented as inspectable scenario branches. |
| 08 — Stress test | {{ACTUAL_SCREENSHOT_04}} | A changed assumption produces a different conditional outcome; before/after inputs remain visible. |
| 09 — Capital Guard / Decision Trace | {{ACTUAL_SCREENSHOT_05}} | Allocation, reserve and policy checks explain the selected or rejected plan. |
| 10 — Creative or experiment workflow | {{ACTUAL_SCREENSHOT_06_OR_REMOVE}} | A creative observation becomes a controlled next-test proposal. |
| 11 — Audience / feedback | {{ACTUAL_SCREENSHOT_07_OR_REMOVE}} | Aggregate segment assumptions or subsequent reporting evidence update the workspace, if built. |

Use the strongest four to six actual images. Prefer full-width shots for the signature scene and paired crops for meaningful comparisons. Preserve readable UI labels and the synthetic/estimated badge. Annotations can identify a control or risk flag but must not invent UI content. Link the walkthrough video where available.

## 11. Challenges Faced

### Engineering trade-offs under a short build window

The proposed architecture addresses a real product trade-off: broad capability can easily produce a fragmented demo, while overengineering the backend can prevent the central experience from becoming usable. The project therefore prioritizes a cohesive, visual-first decision loop with reproducible local intelligence and modular extensions.

Replace the following anticipated challenges with actual implementation experience. For each, provide the observed problem, concrete solution, remaining limitation and repository evidence. Delete challenges that did not occur; the table is a drafting aid, not a history of completed engineering.

| Potential challenge | Intended mitigation | Actual experience and result |
|---|---|---|
| Delayed reporting | As-of filtering and explicit pending state | {{ACTUAL_CHALLENGE_1}} |
| Overconfident projections | Assumptions, uncertainty and conservative checks | {{ACTUAL_CHALLENGE_2}} |
| Interdependent visuals | Shared scenario state and reusable selectors | {{ACTUAL_CHALLENGE_3}} |
| Complex allocation policies | Bounded search, exact budget checks, reason codes | {{ACTUAL_CHALLENGE_4}} |
| External API instability | Local computation and labelled fallback | {{ACTUAL_CHALLENGE_5_OR_REMOVE}} |
| Development time | Prioritize a complete flagship journey over peripheral features | {{ACTUAL_SCOPE_TRADEOFF}} |

**Current limitations:** {{ACTUAL_LIMITATIONS_AND_OPEN_ISSUES}}. In all cases, synthetic outcomes cannot validate real-world marketing performance. A prototype without live data integrations or calibrated models should state those boundaries explicitly.

## 12. Future Enhancements

### From a marketing simulator to a growth intelligence operating system

The prototype demonstrates the interaction and decision architecture. The broader product ambition is a repeatable feedback loop that can learn from real evidence, coordinate marketing work and become more useful each reporting cycle.

| Horizon | Product evolution | Validation gate |
|---|---|---|
| 1 — Real evidence | Consent-aware CSV import, reporting connectors, reconciled outcomes, asset lineage | Verified schemas, reliable temporal joins and data rights |
| 2 — Calibrated intelligence | Hierarchical response curves, incrementality estimation, calibrated prediction intervals, out-of-sample evaluation | Temporal holdouts and randomized/credible quasi-experimental evidence |
| 3 — Experiment operating system | Prioritized A/B tests, power estimation, approval, results tracking, model updates | Test protocol adherence and valid outcome measurement |
| 4 — Marketing execution | Approved campaign briefs, content calendars, lead prioritization, consent-aware follow-up, optional platform integrations | Human approvals, access controls, audit and opt-out policies |
| 5 — Multi-business intelligence | Agency workspaces, client isolation, reusable domain templates and reporting, collaboration | Tenant security, privacy, reliability and documented demand |

### Commercial model hypothesis

An entry-level workspace could provide basic campaign analysis and scenario planning, with paid features for multi-client portfolios, integrations, experiment tracking and export. This is a commercialization hypothesis, not established pricing, traction or revenue. Early validation should involve small-business owners and marketers completing real planning tasks, followed by controlled trials comparing decision quality and measured outcomes.

### The long-term north star

A business owner should be able to ask: “What is the best next decision for my growth budget?” MarketTrace should respond with a defensible plan, the alternatives considered, the risks, what is still unknown, and the experiment most likely to improve the next decision.

> **MarketTrace is not a machine for generating more marketing. It is a system for making marketing decisions worth acting on.**

---

## References and further reading

1. SVC Tech AI Solutions, official Buildathon 2026 submission requirements and PS 02: https://www.svctechai.com/buildathon.html (verified 13 December 2026).
2. HackerRank Orchestrate December 2026, *Are the Campaigns Working?*, conceptual inspiration: https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md .
3. Google Meridian, existing marketing mix modeling and optimization work: https://developers.google.com/meridian . Background only; not claimed as an integrated dependency.
4. Meta Robyn, existing marketing mix modeling work: https://github.com/facebookexperimental/Robyn . Background only; not claimed as an integrated dependency.
5. {{ACTUAL_DATA_AND_TECHNICAL_REFERENCES_ONLY}}.

---

# INTERNAL SUBMISSION PRODUCTION GUIDE — REMOVE FROM JURY PDF

## A. Finalization handoff to Codex

This is a master manuscript, not a submission-ready report. The product is being developed separately. Do not rebuild the application just to satisfy aspirational prose. Read `AGENTS.md`, `idea.md`, `design.md`, `technical.md`, `data-contracts.md`, `implementation.md` and `evaluation.md`; then inspect the actual repository, test outputs and screenshots.

1. Generate a feature inventory with **implemented / prepared or simulated / partial / planned / not implemented** modes. Map every statement in this manuscript to a file, screenshot, output or test where appropriate. If an ambitious feature did not ship, preserve its vision in Section 12, not in an implementation claim.
2. Run the actual build and available tests. Record commands, commit, fixture version, seed, output, failure cases and any measured runtime in `evaluation/results.md`. Reconcile all Playfield values and algorithms to actual fixtures/code. Never invent benchmark scores or pass counts.
3. Capture real browser screenshots of the core user journey. Confirm that scenario controls change outputs, evidence links work and reserve reconciles. Save images in `screenshots/` with descriptive names. If a route is unavailable, omit its screenshot and adjust text.
4. Resolve every `{{...}}` token with verified evidence or delete the unsupported row/claim. Replace formulas if implementation differs. Remove editorial directions, this guide, comments and draft status. Include all twelve official headings and the real team, repo and deployment links.
5. Render the architecture diagram and math properly; assemble the final PDF or DOCX. Inspect every page after export. Ensure text is selectable, images readable, links functional and final file <10 MB (prefer a safe margin). No generated UI reference images in the implementation screenshot section.
6. Publish the actual repository with setup instructions, dependency file, all source code and safe example configuration. Verify it in a signed-out browser. Ensure no secrets, restricted assets, private records or personal data are committed. The form requires original-work confirmation; credit inspiration and any permitted reuse.

### Copy-paste finalization prompt

```text
Read docs/submission.md as the judge-facing master manuscript. Audit the current MarketTrace repository and running app against it. Produce a feature status inventory, run the real available tests, record results with command and commit, capture actual screenshots and resolve the manuscript's placeholders using only observed evidence. Move unimplemented features to Future Enhancements. Keep the ambitious product narrative and all 12 official SVC sections. Do not fabricate AI calls, accuracy, latency, market uplift, screenshots or implementation status. Render the diagram and math, then produce a polished PDF or DOCX under 10 MB and a final Markdown source, with all internal instructions removed. Prioritize the actual frontend and main interactive demo over adding peripheral features. Verify the public repo and links before delivery.
```

## B. Visual editorial direction for the final PDF

**Art direction:** editorial financial intelligence report meets premium product launch. Use the app's actual brand tokens where possible. The proposed palette is ivory `#F5F3EE`, ink `#17171C`, violet `#6543E5`, teal `#087F73`, risk `#B73542`. Use editorial display typography for headlines and a highly legible sans serif for technical text. Use monospaced labels for evidence IDs, scenario names and metadata sparingly. High contrast, generous white space, restrained accent color, consistent figure numbering. Screenshots are the hero visual; avoid stock illustrations and generic AI imagery. Use real charts, source-linked examples and a clean vector architecture diagram.

**Recommended 14-page narrative** (editorial target, not an official page limit; condense or expand based on actual evidence):

| Page | Editorial headline | Content |
|---:|---|---|
| 1 | MARKETTRACE. | Cover, official track, team, links, powerful real UI hero |
| 2 | Make the next rupee count | Section 1, executive overview and product loop |
| 3 | Clicks are not outcomes | Section 2, problem and business gap |
| 4 | The decision operating system | Section 3, module map and differentiation |
| 5 | One market. Multiple futures. | Section 3, signature Parallel Markets and case study |
| 6 | Intelligence you can inspect | Section 4, architecture and responsibility boundaries |
| 7 | Built for the decision, not the stack | Section 5 and implementation overview |
| 8 | Evidence in, decisions out | Section 6, actual data-to-decision workflow and evaluation |
| 9 | Model the uncertainty | Section 7, actual statistical/AI methods and policy |
| 10 | Data with a provenance | Sections 8–9, dataset and actual integrations |
| 11 | The product in motion | Section 10, forensics and scenario comparison |
| 12 | A decision worth defending | Section 10, verified plan and evidence trace |
| 13 | Engineering under constraints | Section 11, actual challenges and limitations |
| 14 | Beyond the campaign | Section 12, future vision, references and closing line |

Do not enforce one page per heading at the cost of readability. Use footer page numbers and a short running title; preserve all mandatory sections. Avoid excessive cover branding that obscures the project title. Use vector diagrams and compress screenshots judiciously (readable first, then file size). No empty placeholder page or unnecessary repeated screenshot.

## C. 100-second demo narrative

**0–10 seconds — The hook.** “This retailer has one lakh rupees left to spend. Its most-clicked advertisement looks like the obvious winner. It isn't.” Open the actual Command Centre; the synthetic badge remains visible.

**10–27 seconds — The reversal.** Compare retained orders, return rates and incomplete reporting in Market Forensics. Show the exact evidence behind the result.

**27–57 seconds — The signature moment.** Enter Parallel Markets. Compare the baseline and constrained strategies; create or select an alternative branch, apply a cost shock or change a policy, and visibly recompute the results. Say these are conditional projections under explicit demo assumptions.

**57–77 seconds — The surprising decision.** Inspect the actual plan and reserve. Explain why an ineligible or unsupported candidate receives no recommended rollout. Show how the constraint verifier arrives at the verdict.

**77–90 seconds — The learning loop.** If shipped, turn the uncertainty into an isolated creative experiment or demonstrate new reporting evidence. Otherwise, show the actual export/trace and describe experiments as the next development stage.

**90–100 seconds — The closing line.** “Most AI marketing tools help you create more advertisements. MarketTrace helps you decide which ones deserve your next rupee.”

Adapt timings to shipped interactions. Never play an animation of an unavailable feature while narrating it as live. If using a prepared demo, label it.

## D. Submission readiness and final compliance

The official page (https://www.svctechai.com/buildathon.html, checked 13 December 2026) specifies PS selection, public GitHub link, a README, source and dependency manifest, no committed secrets, a single PDF/DOCX up to 10 MB with 12 sections, original-work confirmation and one submission per team. Add each team member's required details in the form. The page's dynamic submission status/cutoff was not independently confirmed; check the live form directly before final upload. A deployment and demo video are recommended, not verified mandatory fields.

- [ ] PS 02 exact official title and MarketTrace project title.
- [ ] Every feature claim audited against the actual app; aspirational items marked planned.
- [ ] All 12 sections present in order; no `{{...}}` placeholders, draft comments or internal guide in jury file.
- [ ] Actual evaluation commands/results and known limitations; no unsupported improvement claims.
- [ ] Real, legible screenshots; synthetic labels; consistent budgets and scenario outputs.
- [ ] PDF/DOCX under 10 MB; visually inspected and working links.
- [ ] Public repo tested signed out; source, README, dependency manifest, example env; no secrets.
- [ ] Optional live deployment and video verified; core demo usable without external AI where designed.
- [ ] Data and asset rights confirmed; inspiration credited; team details accurate.
- [ ] Live submission status checked; submit once, keep confirmation number.
