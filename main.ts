// SnoozeProof — one line for the make.fun bounty
// "One Line: The Funniest Excuse for Being Late to Work".
//
// The line is assembled from three deliberate parts:
//   1. the app and what it does, up front, in listing voice;
//   2. the excuse itself, quoted, so the joke is inside the pitch;
//   3. the concrete action — pick a tone, copy the line — and a
//      closing invitation to download a softer landing at work.
// Together they make one line of 142 characters, inside the
// bounty's 160-character limit and the 1-500 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const parts = {
  pitch: "SnoozeProof turns 'my cat hid my keys' into a boss-ready excuse in one tap:",
  action: "pick a tone, copy the line,",
  close: "and download a softer landing at work.",
} as const;

function assembleLine(): string {
  const line = `${parts.pitch} ${parts.action} ${parts.close}`;
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line is ${line.length} characters, outside 1-160`);
  }
  if (line.includes("\n")) {
    throw new Error("line must stay on one line");
  }
  // The pitch only works while both halves survive assembly: the
  // quoted excuse that carries the joke, and the download close.
  if (!line.includes("'my cat hid my keys'") || !line.includes("download")) {
    throw new Error("line lost its excuse or its download close");
  }
  return line;
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, assembleLine() + "\n", "utf8");
