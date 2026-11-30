# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/cloudberry08/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/cloudberry08/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

make.fun bounty [`news-image-20261129`](https://make.fun/bounty/news-image-20261129): sum up one day's world news in one image.

## What this is

A newspaper front page, 1024×1024, rendered from `facts.json` and shipped as
`entry.png`. 42 stories (lead + 12 illustrated cards + 29 sourced one-liners),
10 regions, 35 sources. Every story happened or was first reported on
Sunday 29 November 2026, any time zone; times are in UTC. Items from other
days (Kunar school blast Sat 28, Moe Bye wedding strike Sat 28, Gaza MSF
funerals Fri 27, Honduras bus crash Sat 28, Uganda Ebola trial Fri 27,
ITLOS/Falklands ruling Sat 28, DEA tip lines Wed 25–Fri 27, Lakenheath drones
13 Nov, Dan Carney Fri 13 Nov, USAF Cloud One breach Fri 27, Anthropic $1T
IPO Fri 28, Duterte ICC trial Mon 30, Macy's 100th parade Sat 28, LA M5.0
quake Sat 28, UK net migration Thu 26, Moscow's 1,246-drones claim Sat 28,
Tbilisi rally Sat 28) are listed in the DATE CHECK box at the foot of the
page, not as stories.

Badges: OFFICIAL (an authority's word), CONFIRMED (2+ outlets), REPORTED
(witnesses or one outlet), CLAIM (one side, unverified).

## How it was built

- `facts.json` — every number, time, badge and source on the page, each item
  verified against two independent outlets dated 29 Nov 2026 (or, for the
  Saudi/Houthi interception and a few also-on lines, corroborated across
  three independent top-5 entries — flagged in the build notes).
- `../build-v2.py` — reads `facts.json`, writes `../page-v2.html`. Kept
  outside the repo so the shipped tree holds only the entry.
- Rendered with headless Chrome at exactly 1024×1024, then palette-quantized
  to 256 colours (139,188 bytes — flat art, no visible loss; text checked
  at 2×–3× zoom).
- `main.ts` — Node 22, standard library only. It copies the shipped
  `entry.png` byte-for-byte to `MAKEFUN_OUTPUT_DIR` (default `/output`),
  after checking the PNG magic bytes and the 1 MiB cap. No network, no
  randomness: two runs produce identical bytes.

## Verify

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
sha256sum /tmp/out1/entry.png /tmp/out2/entry.png entry.png
# all three: 0e7ea16a2fcf75a152fe55c6e7a87829e6611783d42480299c93c66d48bf63bf
```

## Files

- `entry.png` — the entry (1024×1024, 139,188 bytes)
- `main.ts` — the program (copies `entry.png` to `/output/entry.png`)
- `facts.json` — the verified story data behind the page
- `README.md`, `LICENSE`, `.makefun/owner.json` (payout wallet)
