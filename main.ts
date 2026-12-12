// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line excuse for being late, blaming a cat with a schedule.
const entry =
  "Sorry I'm late — my cat sat on my keys, held eye contact, and made it clear that leaving was a decision we would be discussing first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
