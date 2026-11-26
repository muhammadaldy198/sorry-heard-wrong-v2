import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const pick =
  "Sorry, I heard 'order more plates' as 'order more planes.' Two planes arrive Tuesday. I have already boarded one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, pick, "utf8");
chmodSync(target, 0o644);
console.log(`Wrote ${target} (${pick.length} chars)`);
