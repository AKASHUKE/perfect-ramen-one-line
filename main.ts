import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "One-Line Recipe for the Perfect Bowl of Ramen";
const limit = 200;
const expectedChars = 165;
const expectedWords = 28;
const craftNote = "Cooking order is the structure: 4-hour broth, seasoning, 2-minute noodles, toppings, then chili crisp last so the finish stays a finish.";

// One-Line Recipe for the Perfect Bowl of Ramen — one line, limit 200 characters.
// Broth, seasoning, noodle timing, toppings and the chili-crisp finish in one cookable sentence.
const line = "Simmer pork bones, ginger and scallion 4 hours, season with soy, mirin and sesame oil, add 2-minute fresh noodles, chashu, egg and nori, and finish with chili crisp.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("finish with chili crisp") || craftNote.length === 0) throw new Error("word count or closing step drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
