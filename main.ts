import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: one sentence only — candlelit 1890 staring, ending on
// the discovery that nobody can even shuffle cards without a tutorial.
// The guard counts sentence-ending punctuation to keep it to one.
const MAX_CHARS = 200;

const clauses: readonly string[] = [
  "If the Wi-Fi dies we light a candle",
  "stare at each other like it's 1890",
  "and discover nobody in this house can shuffle cards without a tutorial",
];

function oneSentence(segments: readonly string[]): string {
  const text = segments.join(", ") + ".";
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) throw new Error("must be exactly one sentence");
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(oneSentence(clauses));
