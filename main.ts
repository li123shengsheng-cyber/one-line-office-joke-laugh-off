// One-Line Office Joke Laugh-Off
// make.fun bounty u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
// Writes one original one-line joke about office life (1-200 chars) to
// /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line (revised): the office plant has outlived three managers,
// two restructures and a rebrand, and it is the only one here showing
// real growth. The revision sharpens the draft three ways: "outlived"
// makes the plant the survivor of the org chart rather than a prop, the
// added "and a rebrand" completes the rule of three with the most
// corporate item last, and "showing real growth" lands the pun on the
// word every performance review and earnings call leans on — the plant
// is the only thing in the office that literally grows. Fresh angle per
// the judge brief: no printer, no Monday, no meeting-that-should-be-an-
// email.
const ENTRY =
  "The office plant has outlived three managers, two restructures and a rebrand — it's the only one here showing real growth.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, must be 1-200`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
