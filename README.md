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

The browser handles all calculations. The app requires no credentials. The build includes a Netlify-compatible _redirects file. The root vercel.json supplies direct-route rewrites on Vercel. On other static hosts, serve index.html for the seven application routes.

## Optional live Copilot

With Ollama running locally and qwen3:0.6b installed, run `npm run build` and `npm run copilot`. Open [the local Copilot workspace](http://127.0.0.1:4174/forensics) and expand Market Intelligence Copilot. Set OLLAMA_MODEL on the server to use another installed model supporting structured JSON. The loopback-only Node server sends cutoff-valid synthetic records to Ollama, validates returned IDs and retrieves displayed figures from the ledger. The static build works independently.

## Demo journey

1. Open Command Centre to see covered outcomes, available capital and the computed next move.
2. Open Market Forensics and switch between clicks, retained orders and return rate. Inspect an ad for source IDs. Change the cutoff to 15 December to include the later synthetic report.
3. In Parallel Markets, compare equal split, click leader and optimized allocations. Change cost shock or budget, duplicate a strategy and edit its ad allocations.
4. Verify the scenario. Decision Trace records the result, policy checks, cutoff and sources. Export JSON from the selected plan version. Reset demo restores the original workspace.
5. Inspect an original still in Creative Studio, use its prepared opening suggestion in Experiment Lab, check the two arms against reserve and export the brief. Audience Twin displays an illustrative aggregate mix.

## Implementation and limits

React, TypeScript and Vite render seven routes. Original SVG artwork, the fixture and numerical engine ship locally. Versioned browser storage holds scenario inputs, custom branches and the latest 20 verification records.

The optimizer searches a ₹1,000 grid with budget and cap boundaries. It ranks by modeled retained orders, evaluates up to eight candidates against aggregate simulated risk and can reserve all capital. Quantiles describe conditional synthetic estimates. Creative Studio uses prepared observations. For a genuine model-assisted evidence ranking, run the optional local Copilot described below.

See [evaluation results](evaluation/results.md), [design specification](docs/design.md), [fixture contract](docs/data-contracts.md) and [phase plan](docs/implementation.md).


## Local jury package

[Read the jury PDF](submission/MarketTrace.pdf) or its [Markdown source](submission/MarketTrace.md). The original expanded authoring manuscript remains in docs/submission.md. Additional browser captures are under screenshots/.

