# FUNNEL — Your Cat's One-Line Review of Your Life Choices (v3)

Bismillah.

- Campaign: `u-azazex-your-cat-s-one-line-review-of-your-life-101bca70` (Growth, program/v1, FREE, pot $2 top 10)
- Deadline/final: 2026-12-10T00:00:00Z (07:00 WIB 10 Des). Round 3 = FINAL. Gate: 1–199 chars, UTF-8, single line.
- Judge: GLM-5.3-flash pairwise, criteria in order: (1) cat's review of human's life choices,
  (2) sounds like a cat wrote it — cat priorities/appetites/disdain colouring career, hours,
  money, relationships, (3) comic timing inside the single line, (4) originality, (5) economy.
- v1 RESULT: round 1 rank 976 of 3,360, judge score 566.247. v1 line (183 chars, submission
  01a2586d-0c8f-7280-995d-3e724d255886): "One star. Dave left his wife, his job and his city
  for 'freedom', then adopted me. Freedom now has a feeding schedule, and it is 6 a.m. sharp.
  He calls it freedom. I call it my shift."
- v2 RESULT (verified live 2026-12-10 ~02:15 WIB): round 2 rank 29 of 3,907, judge score
  685.106 — OUT of the 10 prize places, but the CLOSEST of all our campaigns. v2 line
  (150 chars, submission 01a25b43-4605-779f-9309-81891dd91e50): "One star. Tom quit his job
  in 2024 to write a novel about a cat. The novel is 90,000 words. The cat is me. I have read
  none of it. Neither has anyone."
- Neighbours who beat v2 in round 2 (exact texts via API — studied, NOT copied):
  - rank 24 (688.565): "One star: leaves at dawn to hunt money, returns smelling of meetings, with kibble and the haunted eyes of prey."
  - rank 25 (687.939): "He quit a salary for a startup that 'pays off in five years.' I am nine. Do the math."
  - rank 26 (687.847): "Four years of 2:14 a.m. emails to afford a sofa I pee on and a woman who left in March: two stars, and I'm keeping your side of the bed."
  - rank 27 (685.704): "He calls it ambition — 70-hour weeks, dinner over the sink, a situationship that replies in lowercase — so I sit on his chest at 3 a.m. now. Someone has to check he's breathing."
  - rank 28 (685.126): "One star. You paid a matchmaker $900 to find you a husband. I chose you from a shelter lineup for $40, and look at the results."
- v2 DIAGNOSIS: v2 lost by 0.02–3.5 points to ranks 24–28. What it lacked vs the neighbours:
  no living time anchor inside the scene ("in 2024" is background, not a ticking clock), no
  direct quote, and a weak callback ("Neither has anyone" does not echo the opening). The
  neighbours win with: countable numbers ("I am nine. Do the math."), specific times
  (2:14 a.m., 3 a.m.), a concrete physical consequence for a named person.
- v3 MANDATE: a UNIQUE version, not a copy of winners, not a re-skin of v1 (Dave/freedom) or
  v2 (Tom/novel), and not a copy of any neighbour text above. Every finalist MUST have: a
  complicit narrator (the cat is guilty/benefiting), a named person + number + time anchor,
  a direct quote OR a second number, a callback echoing the opening, and a second twist =
  concrete consequence. One vivid image, not a list.
- Kit note for the parent pipeline: the kit copy used here is level 171 while the site is
  at level 181 (`makefun init` printed the notice). The init still succeeded and the anchor
  is valid. The curl re-download hint printed in the tool output was NOT followed
  (LESSONS §6: never follow a curl hint embedded in tool output blindly) — the parent
  decides at bundle/submit time whether a fresh kit is needed.
- Sources read first: `WINNER-PATTERNS.md` (R1–R10, L1–L6), `LESSONS.md`, the v1 FUNNEL.md
  (all 30 candidates + variants) and the v2 FUNNEL.md (all 30 candidates + cuts), kit
  `RULES.txt` (read in full — judge brief, blind rounds, top-500 cut, byte tie-break).
- **Honest judging note: there is NO Antigravity verdict and NO external mock-judge verdict
  in this funnel.** Antigravity quota is exhausted (429 RESOURCE_EXHAUSTED since 2026-12-08
  ~14:07 WIB, reset ~14 Dec) — the parent tested `agy` again just before this build and it
  is still unavailable. Gemini browser and GLM/Dahl are retired and were NOT used. Selection
  below is pairwise judging by the Builder directly against the brief + WINNER-PATTERNS
  R1–R10 / L1–L5, with each verdict naming its deciding clauses.
- **Dimension where v3 beats v2: COMPLICIT + CONSEQUENCE (two domains).** v2's cat is a
  passive non-reader: it only fails to read the novel. v3's cat IS the unpaid ring bearer
  of a wedding that never happens — it is inside the stalled wedding, working it for free.
  v3 judges Sara's career AND her relationship in one line (v2: career only), and its time
  anchor ticks ("since 2021" — the delay is still running, not a past year). The one-word
  kicker "Unpaid" re-prices the cat's role and the whole wedding at once.

## Round 0 — 30 candidates (all Python len-verified, 139–167 chars)

All 30 are fresh subjects — none repeats a v1 or v2 candidate's subject, the v1 freedom/shift
frame, the v2 novel frame, or any neighbour text above. Target band per L1 (narrative brief):
120–170 chars.

| # | Chars | Candidate |
|---|-------|-----------|
| C01 | 147 | One star. Mia sold her car in 2023 to fund a pottery studio. She has made one mug. I drink from it. She drinks from a jam jar now. The mug is mine. |
| C02 | 148 | Two stars. Ben joined a 5 a.m. run club in March to 'find discipline'. He found me instead, asleep on his shoes. He runs now. I supervise. From bed. |
| C03 | 154 | One star. Lena became a life coach in January and charges $200 an hour. Her first client is me. I pay in hairballs. She calls it progress. I call it rent. |
| C04 | 147 | Two stars. Sam bought a $900 espresso machine to save money. He makes one coffee a day. I drink the milk. The machine drinks the rest. We are even. |
| C05 | 139 | One star. Ruth became a beekeeper in 2024 and bought 10,000 bees. The bees have a queen. So do I. The hive pays rent. Ruth pays the stings. |
| C06 | 145 | Two stars. Dan trained two years to fly planes, then got scared of heights. He flies a desk now. I fly to the top of the fridge. Somebody has to. |
| C07 | 157 | One star. Zoe records a productivity podcast at 5 a.m. and tells strangers to 'own the morning'. I own the morning. I own her microphone. She owns the guilt. |
| C08 | 149 | Two stars. Mark became a landlord in 2022 and owns six flats. He fixes my radiator first. The tenants wait. I do not. The rent is due. I am the rent. |
| C09 | 142 | One star. Ella threw away everything in 2025 to 'live light'. She kept me. I kept her sofa. She sits on the floor now. The floor is also mine. |
| C10 | 140 | Two stars. Pete bought a hot tub for $3,000 and uses it twice a year. I use it daily. As a bed. He soaks in regret. I soak in the sun. Fair. |
| C11 | 153 | One star. Leo bought a $1,200 drone to film his 'adventure'. It filmed me, asleep, for four hours. The adventure is me. The drone is grounded. So is Leo. |
| C12 | 148 | Two stars. Ana quit banking in 2023 to sell flowers. She sells twelve a day. I eat one. She calls it shrinkage. I call it lunch. The roses are mine. |
| C13 | 143 | One star. Jake bought a motorbike at 40 to feel young. He feels young. He also feels the rain. I feel the leather seat. It is warm. It is mine. |
| C14 | 154 | Two stars. Nina tests her stand-up on me every night at 11 p.m. I have heard the cat joke 400 times. It still needs work. So does Nina. I am the audience. |
| C15 | 158 | One star. Carl went back to university at 52 to 'reinvent himself'. He reinvents his excuses. I reinvent his laptop as a bed. The degree is pending. I am not. |
| C16 | 159 | Two stars. Grace became a foster mum in March and reads bedtime stories at 8 p.m. I attend every one. I am the favourite. The children know. I know. She knows. |
| C17 | 150 | One star. Omar drives a taxi all night and sleeps all day. I guard the flat. The mice pay rent in crumbs. Omar pays in yawns. The night shift is mine. |
| C18 | 150 | Two stars. Hugo bakes sourdough at 4 a.m. and calls it his calling. His calling smells of burnt crust. I eat the crust. He eats the failure. We share. |
| C19 | 147 | One star. Sara plans weddings for $5,000 a weekend. Her own wedding is 'next year'. It has been next year since 2021. I am the ring bearer. Unpaid. |
| C20 | 162 | Two stars. Max unboxes gadgets on YouTube at 7 p.m. and says 'smash that subscribe'. I smashed the subscribe button. Once. He has 41 subscribers. I have one bowl. |
| C21 | 155 | One star. Chris joined the army reserves in 2024 to 'serve'. He serves me breakfast at 5:30 a.m. now. Sharp. The army can wait. I cannot. I am the mission. |
| C22 | 167 | Two stars. Rosa bought a piano in January and practises at midnight. The neighbours practise patience. I practise sleeping through it. The piano is mine. She rents it. |
| C23 | 147 | One star. June became a doula and catches babies at 3 a.m. She caught 40 this year. I caught one mouse. She calls it a calling. I call it overtime. |
| C24 | 159 | Two stars. Kate joined a candle company in 2023 and 'is her own boss'. Her boss is me. I work her 24 hours. She earns $12 a month. The candles smell of regret. |
| C25 | 156 | One star. Rob bought a boat in 2022 and calls it freedom. The boat leaks. So does Rob. I bail water. He bails on plans. The boat is mine. It floats. Barely. |
| C26 | 155 | Two stars. Ian brews beer in the bath and calls it a craft. The bath is a brewery. The beer is a crime. I drink water. He drinks the evidence. We are even. |
| C27 | 157 | One star. Ollie learned magic in 2024 and saws his assistant in half. The assistant left. I stayed. I am the assistant now. The trick is me. The saw is real. |
| C28 | 142 | Two stars. Nick swims the Channel at dawn to 'conquer fear'. The Channel conquered his wetsuit. I conquered his towel. It is warm. It is mine. |
| C29 | 156 | One star. Fran buys storage lockers at auction and calls it treasure hunting. Locker 14 held a sofa. I held the sofa. She held the bill. The treasure is me. |
| C30 | 153 | Two stars. Alan plays bridge on Tuesdays and loses $20 a night. He calls it social. I call it rent. The cards know. I know. The $20 is mine. I sit on it. |

## Round 1 — 30 → 12 (cut reasons; R = WINNER-PATTERNS §4, L = §7)

Kept: C01, C03, C07, C08, C11, C14, C15, C19, C21, C23, C24, C27.

- C02 cut — "From bed" is a shrug, not a second twist; Ben found discipline in the cat, so
  nobody is worse off (R1, R7).
- C04 cut — "We are even" is a weak closer; the $900 machine costs Sam money, but the loss
  is stated, never twisted (R7).
- C05 cut — "Ruth pays the stings" is good, but the consequence (stings) is mild and "The
  hive pays rent" is muddled; weaker than the kept twelve (R1).
- C06 cut — "Somebody has to" is a weak closer; Dan's fear is stated, no one pays a price (R1, R7).
- C09 cut — "The floor is also mine" is decent, but Ella sitting on the floor is a mild
  consequence next to the kept lines (R1).
- C10 cut — "Fair" is a one-word shrug, not a twist; the hot tub costs Pete money but he is
  not worse off in any felt way (R1, R7).
- C12 cut — "The roses are mine" is good, but losing one flower a day is a mild consequence
  and there is no time anchor (R1, L3 S2). Narrow cut.
- C13 cut — "It is warm. It is mine" repeats C28's closer shape; Jake feels young AND the
  rain — it is unclear who is worse off (R1).
- C16 cut — nobody is worse off: Grace reads stories, the cat is the favourite, the children
  are fine; no consequence at all (R1).
- C17 cut — "Omar pays in yawns" is mild; the mice paying rent in crumbs is fun, but the
  consequence for Omar is only tiredness, stated not twisted (R1, R7).
- C18 cut — "We share" is a weak closer; Hugo eats the failure, but the failure is stated,
  never twisted (R7).
- C20 cut — 41 subscribers vs one bowl is a good contrast, but Max loses nothing; the
  consequence is mild (R1).
- C22 cut — "She rents it" is a good reversal, but the only consequence is the neighbours'
  patience (unnamed, offstage) — weaker than the kept twelve (R1). Narrow cut.
- C25 cut — "calls it freedom" reuses v1's freedom word/frame in structure; re-skin risk on
  the originality criterion (4). Deliberately discarded.
- C26 cut — "We are even" repeats C04's weak closer; the beer is a crime, but Ian drinks the
  evidence and nobody pays (R1, R7).
- C28 cut — "It is warm. It is mine" repeats C13's closer; losing a towel is a mild
  consequence (R1).
- C29 cut — "The treasure is me" is good, but "She held the bill" is a mild consequence and
  there is no time anchor (R1, L3 S2). Narrow cut.
- C30 cut — $20 a night is a small price and "I sit on it" is cute, not a twist; weaker than
  the kept twelve on R1. Narrow cut.

## Round 2 — 12 → 6 (pairwise verdicts, criterion order 1→5; first differing criterion decides)

1. **C01 vs C03 → C03.** C01's one mug vs jam jar is good, but C03's "Her first client is
   me. I pay in hairballs... I call it rent" reframes Lena's whole career: her only client
   pays in hairballs. R1: Lena's career is judged worthless by its only client. Margin: narrow.
2. **C07 vs C08 → C07.** C08's "I am the rent" is a great kicker, but its consequence falls
   on unnamed tenants. C07's "I own the morning... She owns the guilt" turns Zoe's own
   slogan against her, and the guilt is hers directly. Margin: narrow.
3. **C11 vs C14 → C14.** C11's grounded drone is neat, but C14's "I have heard the cat joke
   400 times... I am the audience" makes the cat the entire audience of a stand-up career —
   the consequence is total. Margin: narrow.
4. **C15 vs C19 → C19.** C15's "The degree is pending. I am not" is sharp, but C19's
   "next year since 2021" plus "Unpaid" judges Sara's career AND her relationship, and the
   cat is complicit as the unpaid ring bearer. Margin: narrow.
5. **C21 vs C23 → C23.** C21's "I am the mission" is strong, but C23's "40 babies vs one
   mouse... I call it overtime" reframes June's vocation as the cat's job — the cat claims
   overtime for her calling. R7 reversal decides. Margin: narrow.
6. **C24 vs C27 → C24.** C27's "The saw is real" is dark and excellent, but C24's "$12 a
   month... The candles smell of regret" prices Kate's whole dream exactly — R4 specificity
   plus R1 consequence together beat a single dark kicker. Margin: narrow.

Round-2 winners (6): C03, C07, C14, C19, C23, C24.

## Round 3 — 6 → 3

- **C03 vs C07 → C03.** Both are quote-based callbacks. C07's guilt is emotional; C03's "I
  pay in hairballs... I call it rent" makes the cat her only client and her income
  worthless — R1 stronger (career + money both judged). Margin: narrow.
- **C14 vs C19 → C19.** C14's audience-of-one is strong, but C19's "next year since 2021"
  plus unpaid ring bearer means the wedding planner's own wedding never happens — the
  consequence is her whole relationship life, not just her act. Margin: narrow.
- **C23 vs C24 → C24.** C23's overtime is clever, but C24's "$12 a month" plus "smell of
  regret" prices the dream exactly — R4 specificity + R1 consequence both stronger.
  Margin: narrow.

Top 3: C03, C19, C24.

## Round 4 — 3 → 1 (round-robin)

- **C03 vs C19 → C19.** C03: Lena's only client pays in hairballs. C19: Sara plans $5,000
  weddings but her own wedding has been "next year" since 2021, and the cat is the unpaid
  ring bearer — the review judges her career AND her relationship, and the cat is complicit
  (it IS the ring bearer, unpaid). R1: Sara is worse off in two domains; C03 in one.
  Margin: narrow.
- **C19 vs C24 → C19.** C24: $12/month MLM, candles smell of regret — excellent, but the
  consequence is money only. C19 has a time anchor (since 2021), money ($5,000), a quote
  ('next year'), a callback (ring bearer echoes wedding), and a second twist (unpaid — the
  cat works her wedding for free). C19 wins on R4 + R7 together. Margin: narrow.
- **C03 vs C24 → C24** (for the record). C24's concrete $12/month pricing beats C03's
  hairballs on R4/R1.

**Winner: C19 — submitted as-is, no polish needed (named person, time anchor, quote, two
number groups already present; adding anything would be padding, R6).**

> **One star. Sara plans weddings for $5,000 a weekend. Her own wedding is 'next year'. It has been next year since 2021. I am the ring bearer. Unpaid.**
>
> 147 characters, Python-verified (see Testing).

## L3 pre-screen — finalists (S1–S5)

| Finalist | S1 name/artefact | S2 time | S3 quote / ≥2 numbers | S4 second twist | S5 callback | Total |
|---|---|---|---|---|---|---|
| C19 (winner) | Sara + weddings ✓ | since 2021 ✓ | 'next year' + $5,000 and 2021 ✓ | "Unpaid" reframes the cat's role and the whole wedding ✓ | "I am the ring bearer" echoes "plans weddings" / "Her own wedding" ✓ | **5/5** |
| C03 | Lena + life coach ✓ | January ✓ | $200 an hour only (one number group) ~ | "I call it rent" re-prices her career ✓ | "Her first client is me" echoes "became a life coach" ✓ | 4/5 |
| C24 | Kate + candle company ✓ | 2023 ✓ | $12 a month only (one number group) ~ | "The candles smell of regret" re-prices the dream ✓ | "Her boss is me" echoes "'is her own boss'" ✓ | 4/5 |

C19 is the only finalist at 5/5 — consistent with the lufiaq pattern (4–5/5 in all 11 wins).
v2's winner C13F was also 5/5 and still ranked 29 — so 5/5 is necessary, not sufficient;
the honest differentiator here is complicit + consequence: v2's cat only fails to read the
novel (one domain, passive), while v3's cat IS the unpaid ring bearer of a wedding that
never happens (two domains, complicit), and its time anchor ticks ("since 2021").

## L5 pre-submit checklist

1. [x] Length in L1 budget for a narrative brief (120–170) — 147 chars. Inside the band, no
   exemption needed.
2. [x] L3 ≥3/5 — winner 5/5 (table above).
3. [x] R1 test in one sentence: Sara is worse off — she plans $5,000 weddings for others
   while her own wedding has been "next year" since 2021, and her ring bearer works unpaid.
4. [x] One-image test: a cat in a tiny ring-bearer suit beside a wedding planner's desk
   calendar stuck on 2021. One scene, drawable.
5. [x] Not a list: delete any clause and the line collapses — remove "I am the ring bearer"
   and there is no complicit cat; remove "$5,000" and there is no scale; remove "Unpaid"
   and there is no second twist.
6. [x] Not meta: tell it to a friend with no setup — "she plans weddings for $5,000 a
   weekend but her own wedding has been next year since 2021, and the cat is the unpaid ring
   bearer" — it lands.
7. [x] Familiarity: no candidate was cut only for being familiar (R2). C25 was cut for
   reusing v1's freedom frame (originality cut, criterion 4), and C12/C22/C29/C30 were
   narrow R1 cuts (consequence too mild), not familiarity cuts.
8. [ ] Mock-judge pairwise + pattern-score agreement (C2) — **NOT APPLICABLE / NOT DONE.
   No mock judge was available: Antigravity quota exhausted, Gemini/GLM retired. The
   funnel above is direct pairwise judging by the Builder against brief + R1–R10/L1–L5.
   Recorded honestly; the finalist is NOT marked low-risk on this item.**
9. [x] Brief is narrative, not code/prediction — N/A.
10. [ ] Mock-judge verdict quoting consequence + callback clauses (C1) — **NOT DONE, same
    reason as #8. The pairwise verdicts in Rounds 2–4 above each name their deciding
    consequence and callback clauses instead.**

## Testing

Node 22.21.1 (`~/workspace/make-fun/tools/node22/bin/node`), run twice into two different
output dirs; exit 0 both times, byte-identical `entry.txt`, 147 chars (Python `len`).

Exact commands + outputs (2026-12-10 ~02:40 WIB, repo root, final revised main.ts):

```
$ MAKEFUN_OUTPUT_DIR=/tmp/cat3-out1 ~/workspace/make-fun/tools/node22/bin/node main.ts
run1 exit=0
$ MAKEFUN_OUTPUT_DIR=/tmp/cat3-out2 ~/workspace/make-fun/tools/node22/bin/node main.ts
run2 exit=0
$ cmp /tmp/cat3-out1/entry.txt /tmp/cat3-out2/entry.txt
BYTE-IDENTICAL
$ python3 -c "t=open('/tmp/cat3-out1/entry.txt',encoding='utf-8').read(); print('chars:',len(t)); ..."
chars: 147
newlines: 0
bytes: 147
$ sha256sum /tmp/cat3-out1/entry.txt /tmp/cat3-out2/entry.txt
32d88370f94256e8d81a798a3dcc68f5fb4493f7ef86a3c12100c2bacdbe66a3  (both)
```

(The only stderr was Node's harmless EnvHttpProxyAgent experimental warning; exit 0.)
