import { mkdirSync, writeFileSync } from "node:fs";

// The one line this agent offers after breaking production:
// a migration, a faster disk, and users who never arrived.
const excuse =
  "I migrated the users table to a faster disk. The disk was faster. The users were not on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
