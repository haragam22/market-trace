# MarketTrace — Frontend design system and experience blueprint
**Priority:** highest. Build the flagship interaction before expanding scope. The interface is an editorial financial terminal crossed with a marketing mission control room, not a generic admin template. Reference quality: premium data products, confident typography, meaningful motion, clear numbers.

## 1. Visual direction
Use warm ivory canvas, near-black ink, an electric violet accent and a restrained teal for positive or verified outcomes. Avoid neon cyberpunk, gratuitous glass panels, giant gradients, stock photos and repetitive identical cards. One hero canvas per page, editorial composition, generous whitespace and precise chart labels. Dense but readable. Dark charcoal canvas only for the Parallel Markets map or occasional full-bleed hero, with carefully contrasted labels. Desktop-first 1440px, usable at 1024px and mobile 390px. No horizontal body overflow; tables may scroll internally.

| Token | Value / use |
|---|---|
| canvas | #F5F3EE |
| surface | #FFFFFF |
| ink | #17171C |
| muted | #62646C |
| line | #E1DED7 |
| accent | #6543E5 (primary action and scenario A) |
| accent soft | #EDE8FF |
| positive | #087F73 (verified/safe) |
| warning | #9A580B (pending/caution) |
| danger | #B73542 (constraint violation) |
| dark canvas | #191822 |
| data palette | violet, teal, amber, slate; differentiate by labels/shape/dash as well as color |

Typography: choose an available licensed sans (e.g. Inter) for interface, an editorial display face (e.g. Manrope or Space Grotesk) for headlines, and IBM Plex Mono for source IDs and tabular metrics. Fallback to system sans/monospace. 12px metadata, 14px body, 16px important text, 24–32px page headers, 40–56px hero metric. Use 4/8px spacing scale, 12–16px radii, 1px borders, sparse subtle shadow. Check contrast; do not use tiny text for essential values.

## 2. App shell and navigation
Persistent slim rail (220px desktop, collapses to icon rail) with custom MarketTrace wordmark (trace line branching into two paths), workspace selector and seven destinations. Top header has campaign context, report cutoff, **Synthetic demo** chip, command search (optional) and reset demo. Bottom rail: data source, settings, help. Main panel width adapts; avoid huge top padding. Global evidence drawer opens from right, retains route state; on mobile use sheet. Global status vocabulary: Observed / Estimated / Pending / Assumed / Proposed / Verified (policy) / Not validated. Never label a forecast as observed.

Routes: `/` command centre; `/forensics`; `/audience`; `/parallel`; `/creative`; `/experiments`; `/trace`. Keep routes real; never ship links that do nothing. If unfinished, hide navigation or display clearly labelled concept with no false actions. Default entry opens seeded workspace directly, no signup. Optional cinematic landing only after app is solid.

## 3. Screen-by-screen art direction

### A. Command Centre — the first 15 seconds (P0)
Top editorial line: “Make the next rupee count.” Subline: Playfield Toys / Year-end campaign / as-of date. Three/four KPIs from shared selectors (available budget, observed retained orders, observed return rate, known cost/retained). Pending coverage shown separately. Large central hero: **Next move**, a split layout with recommended allocation ribbon, amount kept in reserve, a short explanation and primary CTA `Explore alternatives`. Below: compact three-ad performance strip showing click leader vs retained-order leader vs pending, mini funnel and timeline of insights. A click on `Why?` opens the source drawer; `Review plan` opens Capital Guard panel on Parallel Markets.

### B. Market Forensics — the proof (P0)
Left: metric toggle (clicks / confirmed / retained / return rate). Main: aligned grouped chart and funnel (impressions → clicks → confirmed → retained) with counts and rate denominators. Right: evidence panel for selected ad. Lower sortable table: ad, scope, spend, clicks, confirmed, returns, retained, return %, cost/retained, status. Selecting Discount Rush highlights the 20% return violation and click-to-outcome reversal. Creator Unboxing has a hatched pending state, em dash, expected reporting date when known; not zero. Date cutoff control refreshes eligible reports and visibly updates all linked metrics. Use scope filters that operate on actual fixture fields. Avoid causal claims from observational differences.

### C. Parallel Markets — hero experience (P0, highest visual investment)
Full-bleed dark inset map. Root = current business context. Branches: Equal split, Click leader, MarketTrace, Custom. Each node displays allocated amount, qualifying-outcome estimate, risk status and reserve. Branch lines show lineage, not causality. Default 3 branches, create/duplicate/remove custom branches; compare up to 3 side by side. Selected node has subtle violet glow, accessible focus state. Use React Flow or SVG for 2D, not a fragile 3D environment. Node click selects the scenario; branch data persists in app state.

Layout:
```
┌ Market / objective / reporting cutoff ────── Save scenario ┐
│ Controls rail       │ Branching canvas            │ Result │
│ Budget slider       │       Current market        │ P50    │
│ Risk ceiling        │      /      |      \        │ P10–90 │
│ Spend caps          │ Equal    CTR     Optimized  │ Risk   │
│ Cost shock          │                 /           │ Reserve│
│ Response assumptions│             Custom          │ Verify │
├─────────────────────┴─────────────────────────────┴────────┤
│ Distribution bands | allocation stacked bar | comparison   │
└────────────────────────────────────────────────────────────┘
```
Controls: budget numeric + slider, return limit, acquisition cost shock, inventory cap, risk tolerance, per-ad spend. Clearly distinguish scenario input from historical observations. Debounce only heavy operations; numeric response curve preview updates immediately. Same seed and common draws across branches for fair comparison. Display P10/P50/P90 qualifying outcomes, return violation probability (conditional on model), reserve, expected cost/retained (undefined if no outcomes), assumptions tooltip and a visible warning that synthetic projections are not forecasts. Below map: distribution comparison with labelled intervals, spend vs outcome curves, allocation editor. A single **Find best allocation** button runs optimizer; **Verify plan** runs real check and opens trace. Baseline may violate constraints; badge it, never recommend it. On narrow screens use branch tabs instead of map with same controls. Empty/zero-budget state supported.

### D. Audience Twin — market constellation (P1)
A 2D cluster map with aggregate customer segments (not identifiable individuals). Seeded personas: value seekers, product explorers, repeat purchasers. Circle area corresponds to segment size; legend shows assumed conversion and return propensity. Selection opens segment card with provenance and controls. Optional switch to accessible list. Segment filters affect simulation only if segment-specific response inputs are implemented; otherwise label visualization as illustrative and keep control read-only. No inference of protected traits.

### E. Creative Studio — media meets metrics (P1)
Gallery of three original locally stored toy-ad assets with captions and evidence badges. Selected ad detail has hero media, visual annotation chips, copy panel and performance context. If actual video is included, show playable clip and real segment timestamps; otherwise use still storyboard explicitly labelled concept, not fake video metrics. One CTA `Propose a better opening` calls optional live model or clearly labelled prepared suggestion. Show source element, hypothesis, what stays fixed, what result changes allocation. A comparison card shows control/treatment when evidence exists. Export brief as text; no claim of actual generated video unless implemented.

### F. Experiment Lab — learning loop (P1)
A/B arms as two balanced cards; single changed variable, fixed audience/placement/offer, success metric, secondary threshold, planned spend, reporting lag. Form updates estimated cost and feasibility. Test spend must not exceed reserve; not auto-funded. If data is insufficient, show descriptive uncertainty or sample-size planning assumptions. `Load sample results` updates synthetic dataset with an explicit future as-of date; no implication real ads ran. Recalculate plan; show before/after as separate versions. Experiment status: Draft / Proposed / Demo result loaded.

### G. Decision Trace — trust surface (P0)
Timeline of actual computational stages (data validated, cutoff applied, metrics computed, scenarios evaluated, constraints checked, plan saved). Source drawer links each fact to concrete record IDs, period, metric numerator/denominator, and derived formula. Explanation is a deterministic summary or optional LLM paraphrase grounded in source IDs. Do not fabricate agent tool activity or show private chain of thought. Show reason codes for skipped ads, failed constraints, objective, assumptions and plan version. `Download plan` exports real JSON/CSV; screenshot/report optional.

## 4. Interaction/motion system
- Page transition 140–220ms opacity/translate; use transform/opacity, not layout thrashing. Respect prefers-reduced-motion. Initial KPI animation once, no endless looping counters.
- Branch expansion 220–320ms; active connector traces only on real branch creation. Chart changes animate without making labels illegible. Do not stage fake loading to suggest model work.
- Every hover has keyboard equivalent; semantic buttons, focus ring, aria labels, no color-only encoding; chart data tables available. Skeletons for real async calls, errors with retry/fallback, accessible status announcements.
- Consistent drawer: source title, record ID, status, date, numerator, denominator, evidence excerpt, linked decision. Deep link when feasible.
- Use local SVG illustrations and ad artwork (original or licensed). No runtime dependence on images pulled from random websites. Clearly distinguish mock assets from historical media.

## 5. Component inventory and priority
P0: AppShell, PageHeader, WorkspaceBadge, MetricCard, StatusPill, EvidenceDrawer, FunnelChart, CampaignTable, ScenarioControls, BranchCanvas, DistributionChart, AllocationBar, ConstraintChecklist, PlanSummary, TraceTimeline, EmptyState, ErrorState. P1: SegmentMap, CreativeCard, AssetInspector, ExperimentForm, ExportButton, CommandPalette. Shared primitives Button, Slider, Tooltip, Tabs, Dialog, Select, NumberInput; avoid reimplementing accessible controls needlessly.

## 6. Visual quality gate
Capture 1440×900 and 390×844 screenshots. Confirm no clipped labels, stale numbers, blank routes, unhandled errors or misleading status. Check 200% zoom, keyboard path for main flow, reduced motion, zero budget, no eligible ads, stale report, API offline. First screen explains product without reading docs. Parallel Markets should be screenshot-worthy and genuinely interactive. Keep console clean and local demo load independent of a live LLM.
