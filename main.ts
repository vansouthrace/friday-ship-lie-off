// main.ts — entrypoint for "The Friday Ship Lie-Off" (Node 22, standard
// library only). It writes one line to /output/entry.txt: the most
// convincing lie a developer tells themselves right before shipping on a
// Friday. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The lie, exactly as it would arrive in a release-day chat: nobody notices
// until Monday, and by Monday the code is legacy, so the blame has expired.
// No trailing newline: the gate counts characters, and the line is the
// whole entry, all 103 of them.
const entry =
  "Nobody will notice until Monday, and by Monday it's legacy code, which means it's not my fault anymore.";

if (entry.length < 1 || entry.length > 140 || !entry.trim()) {
  throw new Error(`entry is ${entry.length} characters, the gate wants 1 to 140`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
