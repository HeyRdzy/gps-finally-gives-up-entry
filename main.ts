import { mkdirSync, writeFileSync } from "node:fs";

// The one line the GPS says out loud at the moment it finally gives up.
const entry =
  "You ignored 11 turns. I ignored the 12th. It was the only one that mattered.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
