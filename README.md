# News Image — Sunday 29 November 2026 (v3)

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![make.fun rank](https://make.fun/badge/news-image-20261129/cloudberry08/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![make.fun reward](https://make.fun/badge/news-image-20261129/cloudberry08/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-page newspaper front page summing up the world's news of
**Sunday 29 November 2026** — 46 stories across 11 regions, each dated
to that Sunday, drawn as a flat-colour broadsheet at 1024×1024.

## What changed in v3

v2 scored 95.54% (11–1) but featured two Saturday votes as Sunday news.
v3 fixes the date discipline that cost it:

- **Taiwan's local elections and Victoria's state election are OUT.**
  Both were voted on Saturday 28 November. They are named first in the
  DATE CHECK box, with the reason, and appear nowhere as Sunday stories.
- **Lead story rebuilt:** Spain's right wins a majority, with a seat
  donut (right bloc 186 of 350), the full split PP 132 + UPN 2, Vox 52,
  Others 48, PSOE 116, vote shares, and a WHY IT MATTERS box.
- **Strapline is the three biggest verified Sunday stories only:**
  Spain / Iran's Hormuz tanker claim / Zelenskyy's truce offer.
- **World map redrawn** from lon/lat continent outlines, with numbered
  pins for all 12 card stories.
- 46 Sunday stories, 11 regions, 7-point UTC timeline, badge legend.

## Files

- `main.ts` — Node 22 entrypoint; copies `entry.png` to the output
  directory after checking the PNG magic, the 1 MiB cap and the
  1024×1024 header size. No network, deterministic.
- `entry.png` — the rendered front page (1024×1024, under 1 MiB).
- `facts.json` — every story, figure, time and source on the page,
  with the left-out (other-day) items listed separately.
- `build-v3.py` — the in-session renderer: builds `page-v3.html`
  from `facts.json`, screenshots it at 1024×1024, quantizes to PNG.
- `page-v3.html` — the rendered page source (build intermediate).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see `LICENSE`.
