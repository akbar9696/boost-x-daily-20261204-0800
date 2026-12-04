// Entry agent for boost-x-daily-20261204-0800.
// It checks the quoted X posts listed in POSTS.json and stages a copy
// of that file in the output directory. No network, no secrets.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function loadPosts(botDir: string): unknown[] {
  let text = "";
  try {
    text = readFileSync(join(botDir, "POSTS.json"), "utf8");
  } catch {
    die("cannot read POSTS.json in the bot directory");
  }
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    die("POSTS.json is not valid JSON");
  }
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    die('POSTS.json must be an object with a "posts" field');
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    die('"posts" must be an array');
  }
  return posts;
}

function checkPosts(posts: unknown[]): string[] {
  if (posts.length < 1 || posts.length > 4) {
    die(`expected 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  const handles = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string") {
      die("every post must be a URL string");
    }
    const match = POST_URL.exec(item);
    if (match === null) {
      die(`not a valid X status URL: ${item}`);
    }
    if (seen.has(item)) {
      die(`duplicate post URL: ${item}`);
    }
    seen.add(item);
    handles.add(match[1]);
  }
  if (handles.size !== 1) {
    die("all posts must come from a single handle");
  }
  return posts as string[];
}

function main(): void {
  const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? process.cwd());
  const outDir = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out"),
  );
  const posts = checkPosts(loadPosts(botDir));
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
  console.log(`ok: ${posts.length} posts validated`);
}

main();
