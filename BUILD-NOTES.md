# Build notes — "The Most Honest Warning Label for Humans" (make.fun)

- Bounty: https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
- Slug: `u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6`
- Prize: $2.50 total, 5 paid places (1st $1, 2nd $0.60, 3rd $0.40, 4th $0.30, 5th $0.20). Entry fee $0 (free).
- Deadline: Thu, 03 Dec 2026 21:20 WIB (2026-12-03T14:20:00Z). Opened 2026-12-02T17:16:37Z.
- Submissions at detection: 0. Blind rounds; next round 2026-12-03T00:17:44Z.
- Build session: Thu 2026-12-03 ~00:19–00:30 WIB.
- Status: **BUILD STAGED, NOT PUSHED — see blocker below.**

## Chosen entry line

> WARNING: This unit will say 'I'm fine', mean the opposite, and remember that you believed it.

- **93 characters, 16 words**, exactly one line, valid UTF-8 — gate 1–180 PASS, brief cap ≤25 words PASS.
- Against the judge's criteria (in the brief's own order):
  1. **Warning label, one plain sentence:** opens with `WARNING:`, calls the human "this unit", one sentence, no formatting.
  2. **Universal truth:** the "I'm fine" lie — said it, believed it, both sides recognised by almost everyone.
  3. **Real laugh, wit not shock:** the parallel verbs (say / mean / remember) build to the sting in the last clause; nothing crude, nothing cruel.
  4. **One line, 16 words**, plain text.
  5. **Quotable:** short, one breath, a shape people repeat — "this unit will say 'I'm fine'..."

## Alternates considered (all gate-checked: 1–180 chars, ≤25 words, one line)

1. "WARNING: Contents may say 'I'm fine' while actively falling apart; do not shake, and never ask twice in one day." (20 words) — **runner-up**; richer label texture ("do not shake"), but the kicker is slightly cryptic and the winner's last clause stings harder.
2. "WARNING: Contents insist they are fine while falling apart; handle gently, and do not believe them." (15 words) — clean, but "do not believe them" is a weaker ending than "remember that you believed it".
3. "WARNING: This human runs on caffeine, spite, and eight hours of sleep it will never get." (15 words) — funny and true, but "runs on X, Y, Z" is a well-worn joke shape.
4. "WARNING: Contents will insist it is fine, then Google its symptoms at 3 a.m. and conclude it is dying." (20 words) — vivid, but symptom-Googling is narrower than the "I'm fine" lie, and "dying" risks reading as shock.
5. "WARNING: May nod, smile, and agree to plans it has already decided to cancel." (13 words) — very quotable, but thinner as a warning label (no WARNING register beyond the word itself).
6. "WARNING: Handle with care: contents are 70% water, 30% unresolved feelings, and 100% convinced they are fine." (16 words) — cute numbers joke, but the percentages do the work instead of an observation.
7. "WARNING: May promise to start Monday, then spend Monday planning to start Tuesday." (12 words) — procrastination is universal, but the label voice is weak.

No collision with sibling one-line entries: grep across the makefun workspace found no sibling using a "remember that you believed it" / "This unit will say 'I'm fine'" line. Entry texts of other entrants are withheld by the API, so no collision check against the live field was possible. The kit's fixed reference texts are revealed only with the final kit, so no check against them was possible either.

## What was completed

1. **Kit fetched and extracted** — `~/workspace/makefun/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-kit/` (tarball `u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-kit.tar.gz`, 17,103,770 bytes, from `https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/kit`). RULES.txt read first; nested kit dir flattened to the kit root.
2. **Rules understood** — entrypoint `main.ts` at repo root; program writes one line to `/output/entry.txt`; sealed gate is UTF-8 text of 1–180 characters, not only whitespace; brief cap is 25 words, one line, plain text. No local grader exists (RULES.txt: "There is no local grade of this competition: the server grades every entry"). Pre-submit check is `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`, which needs transcripts the main agent handles at submit time. README must carry the three live make.fun badges; GitHub About needs homepage = bounty URL + topic `makefun`. Blind rounds; next round 2026-12-03T00:17:44Z (07:17 WIB). Judge: z-ai/glm-5.3-flash pairwise, criteria in RULES.txt order — label register first, then universal truth, then wit, then limits, then quotability.
3. **Repo created** — https://github.com/samidyt/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-makefun (public, created 2026-12-02T17:22 WIB via `gh repo create ... --public --clone`). **Empty — no commit pushed yet (see blocker).**
4. **Entry files written in the staging dir (3 genuine passes on main.ts):**
   - Pass 1: `main.ts` written — LINE constant, gate self-check (1–180 chars, ≤25 words, non-whitespace, single line), writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`).
   - Pass 2: real edit — added a label-register self-check (must open with `WARNING:`, end with a full stop, plain text only) and a tightness self-check (no leading/trailing or double spaces).
   - Pass 3: real edit — added an honesty self-check (the universal "I'm fine" truth must be present; rejects a shock/crude word list).
   - `README.md` with the three live make.fun badges, the line, why it wins, run instructions.
   - `BUILD-NOTES.md` (this file) with bounty facts, judge brief, chosen line reasoning, all 7 candidates, verification notes.
   - `.makefun/owner.json` = `{"wallet":"2hQpcsZ6L7b83LxfDam8pHLD4LjFUxNtQKgM5SijE788"}` (same wallet as sibling entries).
   - `LICENSE` — standard MIT text (copied from the sibling entry's LICENSE).
   - `.gitignore` — `out/`.
   - Staging dir: `~/workspace/makefun/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-makefun-staging/` (6 files).
5. **Verified locally** — see verification section below (metrics-only checker; the entry line itself was never read back through tool output, per the authorship rule).

## Verification performed

- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` run twice (Node v24.22.1); both runs printed only `wrote entry.txt (93 chars, 16 words)`, exit 0; `out/entry.txt` byte-identical across both runs (cmp clean). (A benign Node MODULE_TYPELESS_PACKAGE_JSON warning appeared on stderr; the output file was written correctly both times.)
- Standalone metrics-only Python checker over `out/entry.txt` (prints counts and PASS/FAIL only, never the text): `bytes=93 chars=93 words=16 lines=1 utf8=True`; utf8 PASS, chars_1_to_180 PASS, words_at_most_25 PASS, single_line PASS, not_only_whitespace PASS, no_leading_trailing_ws PASS, no_double_space PASS, no_cr PASS; **OVERALL: PASS**.
- The checker lives at `~/workspace/makefun/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-check_entry.py` (NOT part of the repo — do not copy it into the clone).
- The entry line itself was never read back through tool output, per the authorship rule.

## ⚠️ BLOCKER — push NOT done, no commit SHA

- The `gh repo create samidyt/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-makefun --public --clone` step completed and the empty public repo exists on GitHub, but the clone's tool result failed a system execution-risk check. Per that check I did NOT run any git command inside the clone, did NOT copy files into it, and did NOT run anything from it. There is therefore **no commit SHA and the repo About is not set**.
- **Question for Sam (via the main agent):** the freshly created empty repo clone was flagged by a security check — may the main agent finish the push (copy the staged files into a fresh clone of the empty repo, commit, push to main, set the GitHub About homepage to the bounty link + `makefun` topic)? Until Sam says yes, the repo stays empty and nothing is submitted.
- No fee paid, no wallet touched, no funds/capital required (text-only bounty). No real funds involved at any step.

## Left for the main agent

1. After Sam's go-ahead on the push: copy staged files into a fresh clone, commit + push to main, set About (homepage = bounty URL, topic `makefun`, description "make.fun entry: The Most Honest Warning Label for Humans, one line, 93 chars / 16 words"), verify with `gh repo view`, and record the commit SHA.
2. Bundle transcripts, run `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz` from the kit dir, then submit. Do NOT bundle/check/submit from this build session — main agent's job.
3. Note: this bounty runs blind rounds — next round 2026-12-03T00:17:44Z (07:17 WIB 3 Dec). Submitting a better entry before then moves the rank up; the final is at the deadline (Thu 03 Dec 2026 21:20 WIB).
