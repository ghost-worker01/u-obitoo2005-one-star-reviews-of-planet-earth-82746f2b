// One-Star Reviews of Planet Earth — make.fun entry (program/v1).
// Writes one plain-text line, the funniest 1-star review of Planet Earth
// we can fit in a single line under 160 characters, to /output/entry.txt.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. This program enforces the same gate
// before writing, so an invalid entry fails loudly here instead of
// silently scoring 0 on the server.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL — rotation / spin-cycle angle. Replaces the tectonic draft:
// "management calls it 'character'" was too subtle, and "management"
// echoes the landlord trope that already saturates the field (dozens
// of visible entries). This line lands harder on a first read (the
// judge's criterion 2): a verifiable specific fact — Earth spins at
// 1,670 km/h at the equator — a complaint every reader has met (rain
// on the washing), and a double-meaning punchline, "spin cycle".
// Angle is fresh: no visible entry in the field uses rotation speed.
const ENTRY =
  "One star. Earth spins at 1,670 km/h and still can't keep the rain off my washing. Worst spin cycle ever.";

const MAX_CHARS = 159;

function gateCheck(text: string): void {
  // Count characters as code points, so any non-ASCII would count fairly.
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  // UTF-8 round-trip: the text must survive an encode/decode unchanged.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("gate: entry is not clean UTF-8 text");
  }
}

function main(): void {
  gateCheck(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const sha = createHash("sha256").update(ENTRY, "utf8").digest("hex");
  console.log(`entry: ${[...ENTRY].length} chars, sha256 ${sha}`);
  console.log(`wrote ${outPath}`);
}

main();
