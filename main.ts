// Revision note: wording left exactly as intended.
// A formal notice left where breakfast used to be.
// Employment ends; dignity remains non-negotiable.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Please accept my resignation effective immediately; the red dot was uncatchable, the promotion fictional, and I refuse to keep chasing management's lies.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
