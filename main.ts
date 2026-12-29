// Keys' excuse, one sentence, 200 characters or fewer.
// Writes the entry to /output/entry.txt for the make.fun mini bounty
// "Your Keys Locked Themselves Inside - One-Sentence Excuse".
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We didn't lock ourselves in on purpose — the door winked, the lock clicked, and after years of being sat on, forgotten, and dropped in puddles, we just wanted one quiet afternoon inside without you.";

// Self-check the gate before writing: 1-200 characters, exactly one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`Sentence must be 1-200 characters, got ${SENTENCE.length}`);
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
