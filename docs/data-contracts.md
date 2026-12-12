# MarketTrace — Data contracts and independent demo fixture
**Status:** implementation contract, not collected or validated business data. Currency INR; all rollout amounts integer rupees. Use original fixtures and assets; no HackerRank data redistribution unless permission is confirmed.

## 1. Core records (TypeScript-style contracts)
```ts
type Id = string;
type DateISO = string;
type Status = 'observed'|'pending'|'assumed'|'estimated'|'proposed';
type Campaign = { id:Id; business:string; title:string; currency:'INR';
  objective:'retained_orders'; budgetINR:number; returnLimit:number;
  inventoryCap:number|null; asOf:DateISO; demo:boolean; datasetVersion:string };
type Ad = { id:Id; campaignId:Id; title:string; channel:string;
  scopeId:Id; assetId:Id; eligible:boolean; capINR:number; tags:string[] };
type Delivery = { id:Id; adId:Id; scopeId:Id; windowStart:DateISO;
  windowEnd:DateISO; publishedAt:DateISO; impressions:number;
  clicks:number; spendINR:number };
type OutcomeSnapshot = { id:Id; deliveryId:Id; publishedAt:DateISO;
  windowEnd:DateISO; maturity:'pending'|'mature'; confirmed:number|null;
  returned:number|null; expectedReportAt?:DateISO };
type Asset = { id:Id; type:'image'|'copy'|'video'|'storyboard';
  path:string; origin:'original'|'licensed'; observations:Observation[] };
type Observation = { id:Id; element:string; description:string;
  evidenceIds:Id[]; mode:'prepared'|'live'; timestampRange?:[number,number] };
type Evidence = { id:Id; sourceType:string; sourceId:Id; label:string;
  asOf:DateISO; status:Status; numerator?:number; denominator?:number;
  formula?:string; note:string };
type Scenario = { id:Id; title:string; parentId?:Id; budgetINR:number;
  returnLimit:number; costShock:number; inventoryCap:number|null;
  riskTolerance:number; seed:number; responseScaleINR:number;
  allocations:Record<Id,number>; strategy:'equal'|'ctr'|'efficiency'|'optimized'|'custom' };
type SimulationResult = { scenarioId:Id; status:'estimated'|'insufficient_data';
  samples:number; retainedP10:number|null; retainedP50:number|null;
  retainedP90:number|null; expectedRetained:number|null;
  riskViolationProbability:number|null; reserveINR:number;
  expectedCostPerRetainedINR:number|null; assumptions:string[] };
type Check = { code:string; passed:boolean; detail:string; evidenceIds:Id[] };
type Plan = { id:Id; version:number; datasetVersion:string; asOf:DateISO;
  scenario:Scenario; result:SimulationResult; checks:Check[];
  verified:boolean; evidenceIds:Id[]; rationale:string; reserveINR:number;
  mode:'local'|'live-assisted'; proposedExperiment?:Experiment };
type Experiment = { id:Id; controlAdId:Id; treatmentDescription:string;
  changedFactor:string; fixedFactors:string[]; armCostINR:[number,number];
  oneTimeCostINR:number; primaryMetric:string; secondaryLimit:number;
  decisionRule:string; deliveryDays:number; reportingDays:number;
  status:'draft'|'proposed'|'demo_result_loaded'; evidenceIds:Id[] };
```
Dates use ISO date or UTC timestamps consistently; date-only cutoff includes that UTC day. Validate return rates 0..1, shocks >=0 for demo, budget/caps integer >=0, impressions >= clicks, returned <= confirmed, no negative counts, no invalid joins, unique IDs. Pending records may contain incomplete counts but do not qualify for rollout. No duplicate delivery IDs. Do not average ratios across rows. Unknown values null. State persistence key `markettrace:v1`; schema version and safe migration/reset.

## 2. Seed fixture specification
Campaign `C-001`, Playfield Toys, Year-end campaign, budget ₹100000, return limit .08, inventory 1600, cutoff 2026-12-12, demo=true, version `synthetic-v1`. Default responseScaleINR 100000, cost shock 0, risk tolerance .10, seed 42. The following values are invented for a reproducible demo; make the badge persistent.

| Ad / scope | impressions | clicks | spend | confirmed | returned | cap | report status |
|---|---:|---:|---:|---:|---:|---:|---|
| A-01 / S-INSTAGRAM / Discount Rush | 160000 | 8000 | 40000 | 400 | 80 | 50000 | mature |
| A-02 / S-GOOGLE / Play in Action | 150000 | 4500 | 40000 | 700 | 35 | 65000 | mature |
| A-03 / S-INSTAGRAM / Creator Unboxing | 120000 | 6000 | 25000 | null | null | 40000 | pending |

All eligible by placement initially; maturity and risk separately determine recommendation. Window Dec 1–7, delivery reports published Dec 8, mature outcome reports Dec 10, pending snapshot Dec 10, expected mature report Dec 15. Use delivery IDs D-01..03, outcome IDs O-01..03, asset IDs CR-01..03. For demonstration of updates add a future synthetic snapshot O-04 for D-03, published Dec 15 (confirmed 320, returned 16), not visible at original cutoff. Never overwrite old evidence. Add a test scenario with all caps zero, a high-risk case and a zero-denominator record. No actual customer names or contacts.

### Original asset directions
- CR-01: bright red discount-led toy ad, copy “Big play. Small price.” prominent 25% off; no false stock claim.
- CR-02: editorial product demonstration still or storyboard, shows toy being assembled, copy “Build something wonderful.”
- CR-03: original illustration of hands opening a toy package; copy “Unbox your next adventure.”
Use original SVG or self-created media. Prepared visual observations reference the actual asset element. No unsupported video timestamp or campaign-effect claim.

### Optional aggregate segments
Value seekers (45%), product explorers (35%), repeat buyers (20%); explicitly synthetic. Use assumed relative price sensitivity and return rates only when implemented in simulator; otherwise show as illustrative context, not a model input. No targeting based on sensitive attributes.

## 3. Import and export
P0 load local structured JSON fixture; CSV import is stretch. Suggested CSV columns: ad_id, scope_id, title, channel, impressions, clicks, spend_inr, confirmed, returned, report_status, window_end, published_at, eligible, cap_inr. Blank confirmed/returned -> null. Preview errors and confirm before replacing state. Do not accept rows with bad totals or future leakage. Optional separate snapshot file supports reporting history. Export plan JSON with dataset version, as-of, assumptions, allocations, check list, simulation quantiles, seed and evidence. CSV export includes formula-injection mitigation for text fields. Exported report prominently identifies synthetic demo and estimated outputs.

## 4. Example expected invariants
- A-01 CTR 5%, A-02 3%, A-03 5%; click count leader A-01.
- A-01 retained 320, return 20%, cost/retained ₹125; A-02 retained 665, return 5%, cost/retained ₹60.15 (rounded).
- A-03 outcome unknown before Dec 15; no supported rollout. Mature totals retained 985, confirmed 1100, returns 115; aggregate return rate 10.45% for mature covered deliveries only. Do not include pending spend in cost per retained for covered set.
- With default cutoff and 8% conservative threshold, A-01 must be rejected and A-03 deferred. A-02 is a candidate subject to risk check and cap. If ₹65000 is recommended, reserve exactly ₹35000; proposed ₹15000 experiment is separate. Optimizer may choose less based on implemented objective/constraints.
