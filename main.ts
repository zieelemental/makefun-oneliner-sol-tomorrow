import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SOL Tomorrow call (built 2026-12-04, ~17:40 WIB; "tomorrow" = 2026-12-05).
// Price basis, verified 2026-12-04 from public sources (Finnhub Binance
// SOL/USDT, CoinGlass, Darvas composite): SOL ~$67, 24h range $62.29-$70.87.
// Dec 3 (UTC): open $70.56, low $62.35, close $68.76 — a violent flush that
// was bought back the same day (+~10% off the low). Dec 2 close $70.55.
// Thesis: the $62.35 wick shows dip buyers defending the $65 area, so the
// bounce extends once $70 is reclaimed; $72 is the next ledge above the
// Dec 2 close. Invalidated by a daily close below $65.
const line =
  "SOL closes tomorrow at $70-$72: yesterday's flush to $62.35 was bought back to a $68.76 close, proving dip buyers defend $65, and a reclaim of $70 opens $72. Invalidated by a daily close below $65.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
