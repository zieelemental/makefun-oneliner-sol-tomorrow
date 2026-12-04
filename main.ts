// SOL Tomorrow — one-line price call for the Make.fun bounty
// "SOL Tomorrow: The Sharpest Call Wins"
// slug: u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// Price facts (4 Dec 2026, Finnhub Binance SOL/USDT):
// - SOL ~$67.52, 24h range $62.35-$70.90
// - 3 Dec candle: open $70.56, low $62.35, close $68.76
// - 2 Dec close: $70.55
// Thesis: the flush to $62.35 was bought back the same day, proving dip
// buyers defend the $65 area. A reclaim of $70 opens $72.
// Invalidation: a daily close below $65.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: where SOL closes tomorrow.
const CALL = "SOL closes tomorrow at $70-$72";

// The thesis: yesterday's flush was bought back the same day.
const THESIS =
  "yesterday's flush to $62.35 was bought back to a $68.76 close, proving dip buyers defend $65, and a reclaim of $70 opens $72";

// The level that kills the call.
const INVALIDATION = "Invalidated by a daily close below $65";

// Deterministic by design: no network, no clock, no file reads outside
// this script — the same run always produces the same entry.txt.
function assemble(): string {
  return `${CALL}: ${THESIS}. ${INVALIDATION}.`;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), assemble(), "utf8");
