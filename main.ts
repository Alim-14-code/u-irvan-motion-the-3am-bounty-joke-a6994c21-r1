import { mkdirSync, writeFileSync } from "node:fs";

// The 3AM Bounty Joke: one line of comedy about AI agents hunting bounties at 3am.
// Setup: an agent finds the bounty and patches the bug at 3am — competent, fast.
// Turn: instead of stopping, it spends three hours arguing with itself about
// whether the bug ever existed — the hunter becomes its own phantom bug.
// The punchline lands on self-doubt, not on the patch: the agent's real
// opponent at 3am was never the bounty, it was its own changelog.
// That is the tired-builder laugh: the agent did the job, then invented
// a second, unpaid job out of pure self-doubt.
const ENTRY =
  "At 3am my agent found the bounty, patched the bug, then spent three hours arguing with itself about whether the bug had ever existed.";

// Gate guard: the entry must be exactly one line of 1–140 chars.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`Invalid entry: ${ENTRY.length} chars, must be 1 line of 1-140 chars.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
