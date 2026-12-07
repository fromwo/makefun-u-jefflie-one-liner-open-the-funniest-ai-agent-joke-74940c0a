import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original joke about AI agents: apologetic, confidently wrong,
// and happy to explain it at length. Fully deterministic: no time,
// no randomness, no network — the same bytes on every run.
const JOKE =
  "My AI agent said sorry, then confidently explained why its wrong answer was right, cited three sources that don't exist, and offered a detailed summary of the apology.";

if (JOKE.length === 0 || JOKE.length > 280) {
  throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
