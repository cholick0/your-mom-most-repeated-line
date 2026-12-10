import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bangun, sudah subuh! Nanti rezekimu dipatok ayam, terus kamu bilang, 'Ibu kok nggak bangunin aku?'";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
