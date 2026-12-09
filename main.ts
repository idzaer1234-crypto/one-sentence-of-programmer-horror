// One Sentence of Programmer Horror - make.fun entry.
// The harness runs this program once per grade; it writes one sentence to
// /output/entry.txt. Nothing else in the sandbox is touched.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The scare: a migration that reports success and quietly drops one row. */
const SENTENCE =
  "The migration finished in 0.4 seconds, which is why nobody noticed users came back with 8,412 rows instead of 8,413.";

const OUT = "/output/entry.txt";

function main(): void {
  const text = SENTENCE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry text is ${text.length} characters, the gate takes 1 to 280`);
  }
  try {
    mkdirSync(dirname(OUT), { recursive: true });
  } catch {
    // The harness makes /output before it runs the program; write beside it if it did.
  }
  writeFileSync(OUT, text, "utf8");
  process.stdout.write(`wrote ${text.length} characters to ${OUT}\n`);
}

main();
