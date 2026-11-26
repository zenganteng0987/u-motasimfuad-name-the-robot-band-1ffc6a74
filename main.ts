import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "404 Not Found — robot band, hit single 'Ctrl+Alt+Delete My Heart' made 10,000 toasters cry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
