import { mkdirSync, writeFileSync } from "node:fs";

// One line, one trailing newline, per the bounty rules.
const ENTRY = "Warning: contents hit 'regenerate' on the truth until it matched their mood.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
