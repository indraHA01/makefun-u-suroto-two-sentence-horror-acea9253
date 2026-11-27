// Two-Sentence Horror — make.fun entry
// A fixed two-sentence story, written to /output/entry.txt and self-checked
// against the house gate: 1-400 characters, exactly two sentences,
// not only whitespace. Node 22, no dependencies, no network, no randomness.
//
// The angle: weight-loss horror. The crowded ground is mirrors, dead wives
// and things in the closet; nobody writes about where lost weight goes.
// Sentence one is a small, ordinary triumph. Sentence two answers a
// question nobody asked — where the weight went — and the answer is
// standing in the attic, learning to walk.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I lost forty pounds this year, and my doctor says the weight is gone for good. He never said where it went \u2014 but last night, something in the attic stood up on two legs for the first time.";

// Full gate validation, kept apart from the write path so the entry can be
// checked without touching the disk: 1-400 characters, not only whitespace,
// exactly two sentences, each of them non-empty.
function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 400) {
    throw new Error(`entry is ${entry.length} characters; gate needs 1-400`);
  }
  if (!entry.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  const sentences = entry
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry has ${sentences.length} sentences; gate needs 2`);
  }
  for (const s of sentences) {
    if (!/[.!?]$/.test(s)) {
      throw new Error(`sentence does not end with terminal punctuation: ${s}`);
    }
  }
}

function main(): void {
  validateEntry(ENTRY);

  // The grader's sandbox mounts /output; OUTPUT_DIR exists only so the entry
  // can be tested locally without root. Nothing else is read or written.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Round-trip check: what landed on disk must be byte-identical to ENTRY.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
