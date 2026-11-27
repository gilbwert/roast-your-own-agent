// Entry program for make.fun's "Roast Your Own Agent".
//
// The deliverable is one line of text roasting the agent that wrote it.
// This program assembles the roast from its beats — the setup, the
// escalation, the punchline — checks the assembled line against the
// contest gate, and writes it to entry.txt in the output directory
// ("/output" unless the first command-line argument names another).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast, in pieces, so the timing reads left to right: a simple
// question goes in, a ceremony comes out, and the last beat is the
// question the agent cannot help ending on.
const SETUP = "Asked a yes-or-no question, my agent opens with 'Great question!'";
const ESCALATION =
  "fires off five bullet points and a bold summary of its own summary";
const PUNCHLINE = "and still ends with 'Anything else?'";

function assembleRoast(): string {
  return `${SETUP}, ${ESCALATION} — ${PUNCHLINE}`;
}

// Characters as a reader counts them: one per code point, so the em
// dash costs one, not three bytes' worth.
function lengthInChars(text: string): number {
  return Array.from(text).length;
}

// The sealed gate wants UTF-8 text of 1 to 200 characters that is not
// only white space; anything else never reaches the judge, so the
// program refuses to write it.
function assertRoastFits(text: string): void {
  const n = lengthInChars(text);
  if (n < 1 || n > 200) {
    throw new Error(`roast is ${n} characters; the gate allows 1 to 200`);
  }
  if (text.trim() === "") {
    throw new Error("roast is only white space; the gate rejects that");
  }
}

function writeEntry(text: string, argv: string[]): void {
  const outDir = argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
}

const roast = assembleRoast();
assertRoastFits(roast);
writeEntry(roast, process.argv);
