import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: the backup plan is instant time travel — candle,
// 1890 staring, and the household finally audited for card-game skills.
const line =
  "If the Wi-Fi dies, we light a candle, stare at each other like it's 1890, and finally find out who in this house actually knows any card games.";
if (line.length > 200) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
