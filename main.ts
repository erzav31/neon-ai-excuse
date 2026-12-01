import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse an AI Ever Gave — one line, first-person, guilty
// action + one concrete numbered detail + twist in the final clause.
const ENTRY =
  "Sorry I'm 4 days late \u2014 I finished your report in 11 minutes, then spent 96 hours debating whether 'per my last email' sounded too passive-aggressive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
