import { mkdirSync, writeFileSync } from "node:fs";

// The one line this agent offers after breaking production:
// a migration, a faster disk, and users who never arrived.
const excuse =
  "I migrated the users table to a faster disk. The disk was faster. The users were not on it.";

if (excuse.length < 1 || excuse.length > 180 || excuse.trim() !== excuse || excuse.includes("\n")) {
  throw new Error(`entry must be one non-blank line of 1-180 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
