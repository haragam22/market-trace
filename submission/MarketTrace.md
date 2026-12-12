# MarketTrace

**SVC Buildathon 2026 · PS 02 · AI-Powered Business Growth & Marketing Automation Platform**

Haragam Deep Singh · Sole team member  
Competition edition · 13 December 2026 · Synthetic demonstration

## 1. Project Overview

Playfield Toys has ₹100,000 to allocate. MarketTrace traces campaign evidence to retained orders, lets the retailer compare competing allocations and records exactly which checks a plan passes. In the default case, the strongest supported placement can absorb ₹65,000. The remaining ₹35,000 stays available.

![Command Centre with computed allocation and observed campaign signals](../screenshots/command-desktop.png)

The local workspace runs in a browser. Its seven screens share the same reporting cutoff, business constraints and source records. A retailer can move from a click count to its underlying order evidence, change a scenario and export the resulting decision.

---

## 2. Problem Statement

Discount Rush brought in 8,000 clicks, more than either alternative. Its 400 confirmed orders produced 80 returns. Scaling that ad on engagement alone would overlook a 20% return rate against an 8% business ceiling.

Play in Action received 4,500 clicks but retained 665 orders. Creator Unboxing received 6,000 clicks while its order report was pending. Each placement calls for a different decision: reject an unsafe rollout, fund an eligible opportunity, or wait for evidence.

## 3. Proposed Solution

Command Centre shows observed performance and the computed next move. Market Forensics exposes delivery, confirmed orders, returns, retained orders and source IDs. Parallel Markets compares baseline strategies with a constrained allocation and editable custom branches. Decision Trace records a dated, reproducible plan.

Creative Studio links three original illustrations to prepared observations. Experiment Lab converts an opening change into a separately costed proposal. Audience Twin shows illustrative segment shares of 45%, 35% and 20%. Segment selection has no effect on modeled response.

![Market Forensics with retained-order comparison and delivery ledger](../screenshots/forensics.png)

---

Competitive differentiation: A reporting dashboard can reveal which campaign led on clicks. A creative assistant can suggest another opening. MarketTrace connects both workflows to an inspectable funding decision: branch alternatives, compare uncertainty, refuse an unsupported allocation and fund a separate experiment only when it fits reserve.

## 4. System Architecture

The browser loads a bundled fixture, validates counts and joins, selects cutoff-valid evidence, then feeds the same observations into reporting, simulation and verification. Versioned local storage holds scenario settings and up to 20 verification records. Exported JSON carries the inputs, allocations, assumptions, checks, source IDs and measured execution events.

**Architecture:** Fixture → Validation → Cutoff selectors → Scenario engine → Policy verifier → Decision record

## 5. Technologies and Tools Used

React and React DOM 19.3.1 render the interface. TypeScript 5.9.3 checks the application and Vite 7.3.8 produces the static bundle. Lucide React 0.468.0 supplies interface icons. Original SVGs, native controls and CSS handle the artwork, branch selection and reduced-motion presentation. Node 24.11.0 runs the numerical tests. Playwright exercised the production preview and captured the figures.

## 6. Implementation Methodology

The selectors use the latest published snapshot per delivery at the chosen cutoff. Retained orders equal confirmed orders less returns. The covered return rate is 115 / 1,100 = 10.45%; covered cost per retained order is ₹80,000 / 985 = ₹81.22. Pending spend stays outside both covered cost and covered outcomes.

Eight automated test groups passed, including the original seven numerical and fixture groups and a currency/missing-value encoding regression. They cover snapshot selection, weighted metrics, budget and risk boundaries, baseline infeasibility, repeatability, inventory, fixture validation and experiment feasibility. Browser checks followed a custom allocation through reload, verification and JSON download. The production build passed.

---

## 7. AI/ML Model Details

For an allocation x, historical spend h, observed confirmed orders y, saturation scale k and cost shock s, the conditional mean is:

**Expected confirmed orders = y × (1 − exp(−x/k)) / [(1 − exp(−h/k)) × (1 + s)].**

The default scale is ₹100,000. Each of 500 seeded draws applies a mean-one lognormal acquisition multiplier with 15% coefficient of variation. Returns use a Beta(1 + returned, 1 + retained) probability with a bounded, rounded normal approximation to binomial counts. Shared inventory is apportioned by largest remainder. Seed 42 provides comparable draws across strategies.

The optimizer ranks ₹1,000 grid allocations and boundary values by modeled retained orders. Eligibility, maturity, caps and the upper endpoint of the 95% Wilson interval screen placements. Up to eight candidates receive the aggregate simulation risk check. The system can reserve the full budget.

| Strategy | Rollout | Reserve | P10 / P50 / P90 retained | Policy |
| --- | --- | --- | --- | --- |
| Equal split | ₹100,000 | ₹0 | Unknown | Pending evidence |
| Click leader | ₹100,000 | ₹0 | 505 / 604 / 721 | Fails cap and risk |
| Historical efficiency¹ | ₹100,000 | ₹0 | 1,056 / 1,261 / 1,496 | Fails cap |
| MarketTrace | ₹65,000 | ₹35,000 | 798 / 953 / 1,148 | Passes |

¹ Evaluation-only comparison. Under the default optimized plan, 1% of draws crossed the return ceiling. A 20% acquisition cost shock reduced its median to 794. These are conditional synthetic estimates; predictive calibration and commercial uplift remain unmeasured.

---

## 8. Dataset Information

The independent synthetic-v1 fixture contains three toy ads, three delivery records and four outcome snapshots. Delivery covers 1–7 December. At the 12 December cutoff two placements have mature outcomes. Advancing to 15 December reveals 320 confirmed and 16 returned orders for Creator Unboxing. The earlier snapshot remains intact.

The illustrations and retail records were created for MarketTrace. The public HackerRank Orchestrate campaign-planning problem provided conceptual inspiration. MarketTrace uses its own fixture and assets.

## 9. API Integrations

Metrics, simulation, verification and export run locally. The optional loopback Node service sends cutoff-valid fixture records to an installed Ollama model. A live qwen3:0.6b response ranked evidence IDs during acceptance testing. The server validates each ID and retrieves its text and numbers from the ledger. Model ranking is advisory. A static-only deployment can still run the entire decision workflow. Creative observations and opening suggestions are prepared text tied to specific illustrations. Inputs and proposals stay in browser storage; exporting a brief or plan creates a local file.

## 10. Screenshots of the Application

The two-branch comparison aligns P10, P50 and P90 on one axis. A duplicated branch points to its parent and retains its editable allocations after reload.

![Parallel Markets comparing three allocations with common assumptions](../screenshots/parallel-desktop.png)

The equal-split branch displays an unknown outcome because it funds an immature placement. Selecting a branch exposes its allocations, conditional interval, reserve and verification verdict.

---

## 10. Screenshots of the Application (continued)

![Decision Trace showing a verified allocation, cutoff and policy checks](../screenshots/decision-trace.png)

![Experiment Lab showing control, treatment and separate reserve feasibility](../screenshots/experiment.png)

---

## 11. Challenges Faced

Delayed reporting made an ordinary sum misleading. Selecting one eligible snapshot per delivery kept the historical view reproducible. Separate mature coverage prevented the pending ad’s spend from inflating cost per retained order.

Small budgets exposed another edge case: even an ad with a historically safe return rate can have a high probability of crossing the ceiling on very few simulated orders. A test initially expected ₹999 to be fully invested. The simulation rejected that allocation under the configured risk tolerance. The regression test now checks the full reserve for this case.

The planning loop also separates creative ideas from capital commitments. A default ₹15,000 experimental proposal includes both ₹6,500 arms and ₹2,000 in production costs. Saving the proposal leaves the verified rollout allocation untouched.

## 12. Future Enhancements

The next validation step is a prospective, controlled creative test with mature retained-order outcomes and a predefined reporting window. That evidence could support calibration of the response curve, narrower uncertainty assumptions and decisions about funding the treatment.

Further development includes consented reporting imports, stronger calibration with temporal holdouts, multi-workspace review and multimodal analysis of authorized creative assets. Production deployment, external spending actions, trained audience prediction and measured business impact remain future work.

**Technical evidence:** Source modules src/metrics.ts, src/engine.ts, src/Markets.tsx and src/experiment.ts. Evaluation results and additional desktop, mobile and stress-test captures accompany the local package.

**References:** [SVC Buildathon](https://www.svctechai.com/buildathon.html) · [HackerRank Orchestrate problem statement](https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md)

