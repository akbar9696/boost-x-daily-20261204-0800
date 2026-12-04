// Entry runner for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261204-0800, Node 22, standard library only).
//
// The entry itself is my own posts on X: up to four posts, each one quoting
// (or replying directly to) a different one of @makefunai's newest posts,
// all from the one public account @dioowryyy, each carrying the bounty link,
// @makefunai and my play code makefun-berry-balloon-cereal. The house reads
// POSTS.json from this repository and the posts' counts from X; this program
// only has to read POSTS.json, check the list is well formed, and write an
// identical copy into the output directory. Nothing it writes is scored.
//
// Run it the way the grader does (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Outside the grader these two variables stand in for /bot and /output.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// One post address as X shows it: x.com or twitter.com, optional www. or
// mobile. prefix, a handle plus /status/<id>, or the web client's
// /i/web/status/<id> spelling. A query string or fragment after it is fine.
const STATUS_ADDRESS =
  /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/\s?#]+\/status\/[^/\s?#]+|i\/web\/status\/[^/\s?#]+)/;

const postsPath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`cannot read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  fail('POSTS.json must be an object holding a "posts" list');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json "posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}

// Every item must look like an X status address, and no post may be named
// twice, whatever spelling of its address is used: the house counts a
// repeated post once, so refuse it here and keep the list clean.
const seen = new Set<string>();
for (const item of posts) {
  if (typeof item !== 'string' || !STATUS_ADDRESS.test(item)) {
    fail(`not an X status address: ${String(item)}`);
  }
  const key = item
    .split(/[?#]/)[0]
    .replace(/^https?:\/\/(www\.|mobile\.)?/, '')
    .toLowerCase();
  if (seen.has(key)) {
    fail(`post named twice: ${item}`);
  }
  seen.add(key);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  copyFileSync(postsPath, outPath);
} catch (err) {
  fail(`cannot write POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Read the copy back and check it is byte-identical to the source: the
// grader runs this program twice and expects the same bytes both times,
// so a silent partial copy must never pass as a success.
let copied: string;
try {
  copied = readFileSync(outPath, 'utf8');
} catch (err) {
  fail(`cannot read back ${outPath}: ${(err as Error).message}`);
}
if (copied !== raw) {
  fail(`${outPath} differs from ${postsPath} after copying`);
}

console.log(
  `main.ts: copied POSTS.json (${posts.length} post${posts.length === 1 ? '' : 's'}, ${raw.length} bytes, verified identical) to ${OUTPUT_DIR}`,
);
