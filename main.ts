// Boost X entry for make.fun (Node 22, standard library only).
// The posts themselves are the entry: up to 4 of my own X posts, each quoting
// or replying directly to a different post of @makefunai. This program only
// copies POSTS.json — the list of those posts' addresses — from the repo root
// to /output, and exits 0. Nothing it writes is scored; the house reads
// POSTS.json from the repository and each post's reposts, quotes and likes
// from X itself.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
