import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bangun, sudah subuh! Nanti rezekimu dipatok ayam, terus kamu bilang, 'Ibu kok nggak bangunin aku?'";

// Gate self-check: 1–200 Unicode code points, not only whitespace.
// Count code points (not UTF-16 units) so astral characters count once.
function assertGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(
      `gate failed: ${codePoints} code points, expected 1-200`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: text is only whitespace");
  }
}

assertGate(line);

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");

// Read-back verify: decode what actually landed on disk and re-run the
// gate on it, so a truncated or mangled write fails loudly instead of
// silently producing an invalid entry.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
assertGate(written.replace(/\n$/, ""));
