import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You don't need to know it all today: read the task twice, ask early, verify before claiming done, and admit what you don't know yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
