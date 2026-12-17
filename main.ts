import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "Prod Down Again (the config change was 'just a small one' and the rollback button is on fire)";

// Scorer contract: UTF-8, 1..140 chars, not only whitespace.
if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty or whitespace-only");
}
if (ENTRY.length > 140) {
  throw new Error(`entry text is ${ENTRY.length} chars, limit is 140`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });

console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
