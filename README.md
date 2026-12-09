# Your Cat's One-Line Review of Your Life Choices — v3

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Namskuy/your-cat-s-one-line-review-of-your-life-v3/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Namskuy/your-cat-s-one-line-review-of-your-life-v3/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Bounty: https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70

A program that writes one line — the review a cat would write about its human's
life choices, in the cat's own voice — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`).

## The line (147 characters, gate 1–199)

> One star. Sara plans weddings for $5,000 a weekend. Her own wedding is 'next year'. It has been next year since 2021. I am the ring bearer. Unpaid.

v3 of the v2 entry (150 chars, round 2 rank 29 of 3,907, judge 685.106 — out of the
prize places, but the closest of all our campaigns). v3 beats v2 on **complicit +
consequence**: v2's cat only fails to read the novel; v3's cat IS the unpaid ring
bearer of a wedding that never happens, judging Sara's career AND her relationship
in one line, with a time anchor that ticks ("since 2021"). The one-word kicker
"Unpaid" re-prices the cat's role and the whole wedding at once. Full funnel
(30 → 12 → 6 → 3 → 1) in `FUNNEL.md`.

## How it works

`main.ts` (TypeScript, Node 22) holds the winning line from the funnel in
`FUNNEL.md`, checks it is a single line of 1–199 characters (plus a whitespace
check and a pure-ASCII byte check, since the ranking tie-break counts bytes),
creates the output directory (never chmoding `/output` itself), and writes
`entry.txt` with a read-back verification.

## Test (official Node 22.21.1)

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cat3-out1 ~/workspace/make-fun/tools/node22/bin/node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/cat3-out2 ~/workspace/make-fun/tools/node22/bin/node main.ts
cmp /tmp/cat3-out1/entry.txt /tmp/cat3-out2/entry.txt   # byte-identical
python3 -c "print(len(open('/tmp/cat3-out1/entry.txt', encoding='utf-8').read()))"  # 147
```

Verified 2026-12-10 ~02:40 WIB: exit 0 both runs, byte-identical `entry.txt`,
147 chars, 147 bytes, single line, no trailing newline,
sha256 `32d88370f94256e8d81a798a3dcc68f5fb4493f7ef86a3c12100c2bacdbe66a3`.
