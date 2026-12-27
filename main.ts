import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Recipe for the Perfect Bowl of Ramen — one line, limit 200 characters.
// Broth, seasoning, noodle timing, toppings and the chili-crisp finish in one cookable sentence.
const line = "Simmer pork bones, ginger and scallion 4 hours, season with soy, mirin and sesame oil, add 2-minute fresh noodles, chashu, egg and nori, and finish with chili crisp.";
if (line.length > 200) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
