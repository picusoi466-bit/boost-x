// Boost X entry for make.fun (Node 22, standard library only).
// The posts themselves are the entry: up to 4 of my own X posts, each quoting
// or replying directly to a different post of @makefunai. This program reads
// POSTS.json from the repo root, checks it names 1 to 4 post addresses, and
// writes the same bytes to /output/POSTS.json. Nothing it writes is scored;
// the house reads POSTS.json from the repository and each post's reposts,
// quotes and likes from X itself.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function die(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

function readPosts(): string {
  try {
    return readFileSync(join(repoDir, 'POSTS.json'), 'utf8');
  } catch (err) {
    die(`cannot read POSTS.json: ${(err as Error).message}`);
  }
}

const raw = readPosts();

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  die('POSTS.json is not valid JSON');
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  die('POSTS.json must be an object with a posts list');
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  die('POSTS.json must name 1 to 4 posts');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
