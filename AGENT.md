# boost-x-daily-20261204-0800 — agent notes

Entry for make.fun's "Boost make.fun's newest posts on X" (4 Dec 2026, $100 / top 50, deadline 5 Dec 2026 15:00 WIB).

## The entry

Up to 4 of my own posts on X, each quoting (or replying directly to) a different one of @makefunai's newest posts, all from the one public account @dioowryyy. Every post's own words carry the bounty link, @makefunai and the play code `makefun-berry-balloon-cereal`. That same account likes each @makefunai post it answers, before submit, and keeps the like until the results are out.

Pool: @makefunai posts with id >= floor post https://x.com/makefunai/status/2127815299768492175 (Wave AI). No plain reposts, no replies to other accounts. New @makefunai posts made while entries are open join the pool at once.

Pool posts picked for this round (verified via FxTwitter, 4 Dec ~15:20 WIB — all author makefunai, standalone, not a repost, not a reply):
1. https://x.com/makefunai/status/2128745973161902250 — 20-0 NFL roster draft game (Nick Baumeyer), 4 Dec 06:59 UTC
2. https://x.com/makefunai/status/2128683009801175095 — ResalePal (Gibb Holt), 4 Dec 02:49 UTC
3. https://x.com/makefunai/status/2128616750208221626 — trading dashboard (Arnold Huamanchauca), 3 Dec 22:25 UTC
4. https://x.com/makefunai/status/2128576452794986530 — Harpagia idle RPG (Ken Law), 3 Dec 19:45 UTC

The 4 quote drafts (fresh words, not reused from the 2 Dec or 3 Dec rounds) are in notes-builder.md next to this repo.

## Files

- `main.ts` — reads POSTS.json, validates the list (1–4 X status addresses, no duplicates), copies it byte-identical to the output directory and reads the copy back to verify. Node 22, stdlib only.
- `POSTS.json` — the 4 post addresses. PLACEHOLDER in phase 1 (it names the 4 pool posts so main.ts can run); replaced in phase 2 with the 4 real quote-post URLs from @dioowryyy.
- `README.md`, `LICENSE` (MIT), `.makefun/owner.json` (payout wallet claim).

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Must exit 0 and write identical bytes on repeated runs.
