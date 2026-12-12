# MarketTrace — Evaluation plan
This is a test protocol, not a results report. Run tests and record actual outputs before submission. Synthetic scenarios validate mechanics, not market prediction accuracy or business uplift.

## 1. Automated checks (minimum gate)
| ID | Test | Expected |
|---|---|---|
| E01 | Default mature data | correct 320/665 retained, 20%/5% return, costs |
| E02 | Pending outcome | null; no recommended rollout |
| E03 | Future published snapshot | excluded at cutoff, included when cutoff advances |
| E04 | Cumulative snapshots | latest only, no double count |
| E05 | Budget zero | all allocations/reserve zero, no division by zero |
| E06 | All ineligible or high risk | reserve all; clear reason |
| E07 | Ad cap and budget | no recommended allocation exceeds either |
| E08 | CTR baseline vs optimized | CTR leader shown as violating 8% threshold; same assumptions |
| E09 | Stress change | positive cost shock reduces expected orders with fixed other parameters |
| E10 | Identical seed and scenario | reproducible results; p10 <= p50 <= p90 |
| E11 | Inventory | modeled fulfilled quantities obey configured cap |
| E12 | Missing denominator | rate null, not infinity or NaN |
| E13 | Invalid import | rejected with actionable field errors |
| E14 | Test budget | proposed test cost separately checked against reserve |
| E15 | Evidence links | every reason references existing, cutoff-valid records |
| E16 | Offline/API failure | core journey works; prepared mode explicit |
| E17 | Untrusted creative text | cannot change budget, verifier or tool policy |
| E18 | Persistence/reset | scenario reload restores inputs; reset returns fixture |

## 2. Baselines and outcome reporting
Compare equal split, highest CTR, historical retained-order efficiency, optimized. Use identical budget, cutoff, same model and common seed. If data inadequate, mark plan unknown; if infeasible, mark failure rather than silently adjust. Report allocation, reserve, expected retained, p10/p50/p90, risk and check status. Include assumptions and data coverage. No real-world uplift claim. Optionally run a separate known synthetic ground-truth model to check robustness to misspecification, clearly distinguish training/calibration and test settings. Any external dataset evaluation needs licensing, valid task match and temporal/holdout split.

## 3. Actual run template
```
Commit:
Date / environment:
Data version / seed / sample count:
Command:
Tests passed / total:
Failed checks and known issues:
Optimizer search time / simulation time (median, sample count):
Optional LLM provider / model / calls / input and output tokens / cost estimate:
Screenshots captured:
```
Store actual results in `evaluation/results.md` or JSON. Never replace missing usage with an invented value. Explain when provider usage unavailable. Target (not claim): core scenario computation <300ms for default demo on development laptop; optimization <2s, verify <100ms. Measure before claiming performance.

## 4. UI acceptance
Test 1440×900 and mobile 390×844. Keyboard navigate to Parallel Markets, modify budget, create/select branch, compare, verify and export. Check status announcements, focus, reduced motion, responsive overflow and consistent metrics across routes. Test fresh load and deep link on deployed static host. A second person should complete core story with no instructions; record actual findings. No dead primary buttons or fabricated activity. Screen recording must use actual app, label demo data.
