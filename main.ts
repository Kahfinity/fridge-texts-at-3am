import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

const MESSAGE =
  "You opened me at 3am to stare at the same mustard you rejected at 1:40. Did you think it got promoted?";

function validateEntry(text: string): string {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only");
  }
  const charCount = [...text].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(`Entry length ${charCount} is outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  const entry = validateEntry(MESSAGE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
}

main();
