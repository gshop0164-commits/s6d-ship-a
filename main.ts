// Friday Ship A — basically done.
// Node 22, standard library only. Writes one line, at most 140 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is the lie told on a Friday about shipping: "basically done"
// hiding the one thing that is not done at all.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "It's basically done — just one tiny deploy left, and by tiny I mean the entire database migration I haven't started.";

function gate(text: string): string {
  const clean = text.trim();
  const n = [...clean].length;
  if (n < 1 || n > 140) throw new Error(`gate: ${n} characters, need 1-140`);
  if (clean.includes('\n')) throw new Error('gate: must be a single line');
  if (!/\S/.test(clean)) throw new Error('gate: must not be only whitespace');
  // A Friday ship lie should name the thing being shipped.
  if (!/deploy|ship/i.test(clean)) throw new Error('gate: line must mention shipping or deploying');
  return clean;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const final = gate(LINE);
writeFileSync(join(outDir, 'entry.txt'), final, 'utf8');
console.log(`wrote entry.txt (${[...final].length} chars)`);
