import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The migration ran fine in staging; production just had the audacity to contain real data.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function countCodePoints(entry: string): number {
  return Array.from(entry).length;
}

function gate(entry: string): void {
  const chars = countCodePoints(entry);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
