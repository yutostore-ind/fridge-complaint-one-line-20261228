// Your Fridge's Funniest One-Line Complaint About You
// Make.fun bounty entry: writes ONE line (1-280 characters) to
// /output/entry.txt, spoken by the fridge about its owner. Picked from
// 10 scored candidates with position-swapped pairwise duels among the
// top four; judge criteria in order: funny, human, original. The two
// timestamps two minutes apart carry the scene, and the punchline
// lands in the final words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 280;

const line =
  "At 11:47 p.m. you whispered 'just one bite' to a cheesecake, and I had to watch you come back at 11:49 with a bigger fork.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, unpadded.
if (line.trim() !== line || line.includes("\n") || line.includes("\t") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}

// The concrete details are the joke: both timestamps, the whispered
// promise, and the punchline closing the line must survive any edit.
for (const required of ["11:47", "just one bite", "cheesecake", "11:49"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}
if (!line.endsWith("with a bigger fork.")) {
  throw new Error("entry must end on the punchline: with a bigger fork.");
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
