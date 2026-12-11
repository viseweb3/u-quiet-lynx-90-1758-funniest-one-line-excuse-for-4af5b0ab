// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line excuse for being late, blaming a rehearsed apology that earned a bow.
const entry = "Sorry, I rehearsed this apology in the mirror, nailed it, took a bow, and somehow that used up the exact twelve minutes I was already late by.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
