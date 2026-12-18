// One Line: The Fridge at Midnight — one sentence, at most 280
// characters, about opening the fridge at midnight. Writes the entry
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set,
// for local checks). Deterministic: no network, no randomness, no
// clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Midnight, barefoot, open fridge: I was eating shredded cheese by the handful when it started beeping — not because the door was open too long, but to tell on me.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-280 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 280) throw new Error(`gate: ${chars} chars, need 1-279`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: one sentence — exactly one sentence-ending full stop, at the end.
  const stops = [...text].filter((c) => c === "." || c === "!" || c === "?").length;
  if (stops !== 1 || !text.endsWith(".")) throw new Error(`brief: ${stops} sentence stops, need one sentence`);
  const required = [
    "Midnight, barefoot, open fridge",
    "shredded cheese by the handful",
    "started beeping",
    "door was open too long",
    "to tell on me",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
