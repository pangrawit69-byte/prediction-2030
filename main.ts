// Writes the entry: one funny, realistic prediction about 2030,
// at most 160 characters, wholesome enough for all ages.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'In 2030, your fridge will judge your 2 a.m. snack choices out loud, ' +
  'and honestly, it will have a point.';

if (line.length > 160) throw new Error(`line is ${line.length} characters, over the 160 cap`);

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
