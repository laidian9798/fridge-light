// Your Fridge Light Saw Everything at 3 A.M.
// make.fun bounty: u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d
//
// One line, spoken by the fridge light. It names the leftover
// (lo mein), the excuse made in the moment ("Just water"), and
// who took the blame at breakfast (your brother) — then turns on
// its last clause: the light was never a silent witness, it told
// the freezer, and the freezer tells everyone.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "3 a.m. Leftover lo mein. 'Just water,' you told me. Your brother took the blame at breakfast. I told the freezer. The freezer tells everyone.";

// The gate from the brief: a single line of at most 160
// characters. Fail loudly rather than write an invalid entry.
const MAX_CHARS = 160;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must have no leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line must not contain links or wallet addresses");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back: the file on disk must be exactly the line above,
// byte for byte, with no trailing newline sneaking in.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: /output/entry.txt does not match the entry line");
}
console.log(`wrote /output/entry.txt (${LINE.length} characters)`);
