# MarketTrace

A local-first marketing intelligence workspace for SVC Buildathon PS 02. The independent Playfield Toys fixture follows three placements from delivery evidence to a constrained rollout decision.

## Run

Use Node 24 and npm.

~~~sh
npm ci
npm run dev
npm test
npm run build
npm run preview
~~~

The browser handles all calculations. The app requires no credentials. Static hosting needs an index.html fallback for /forensics, /parallel and /trace.

## Demo journey

1. Open Command Centre to see covered outcomes, available capital and the computed next move.
2. Open Market Forensics and switch between clicks, retained orders and return rate. Inspect an ad for source IDs. Change the cutoff to 15 December to include the later synthetic report.
3. In Parallel Markets, compare equal split, click leader and optimized allocations. Change cost shock or budget, duplicate a strategy and edit its ad allocations.
4. Verify the scenario. Decision Trace records the result, policy checks, cutoff and sources. Export JSON from the selected plan version. Reset demo restores the original workspace.
5. Inspect an original still in Creative Studio, use its prepared opening suggestion in Experiment Lab, check the two arms against reserve and export the brief. Audience Twin displays an illustrative aggregate mix.

## Implementation and limits

React, TypeScript and Vite render seven routes. Original SVG artwork, the fixture and numerical engine ship locally. Versioned browser storage holds scenario inputs, custom branches and the latest 20 verification records.

The optimizer searches a ₹1,000 grid with budget and cap boundaries. It ranks by modeled retained orders, evaluates up to eight candidates against aggregate simulated risk and can reserve all capital. Quantiles describe conditional synthetic estimates. The demo has no live AI, ad integrations, authentication or backend.

See [evaluation results](evaluation/results.md), [design specification](docs/design.md), [fixture contract](docs/data-contracts.md) and [phase plan](docs/implementation.md).

