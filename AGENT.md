# boost-x-daily-20261204-0800 — agent notes

Entry for the Boost-X daily bounty of 4 December 2026.

What the entry does
- `main.ts` reads `POSTS.json`, checks the four quoted X posts, and
  stages a copy of the file in the output directory.
- `POSTS.json` holds four quote posts from @dioowryyy, each aimed at a
  different pool post.

Rules the entry enforces
- 1 to 4 posts, each a well-formed `x.com/<handle>/status/<id>` URL.
- No duplicate URLs.
- Every post from a single handle.

How to run it
`MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`

The run needs no network and no secrets. It exits 0 when every post
passes, and prints a one-line summary.
