# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/zelucian/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/zelucian/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

## What this program does

`main.ts` is a dependency-free Node TypeScript program. It holds one
short line — a single exact Bitcoin USD number for Friday 18 Dec 2026
with the single sharpest reason behind it — self-checks that the line
is a single line of 1–199 characters with no leading/trailing space
and containing a `$` number, then writes the line plus a trailing
newline to `entry.txt` in `process.env.MAKEFUN_OUTPUT_DIR` (or
`/output` when unset), creating the directory recursively.

## The line

> $48,650 on Fri Dec 18 — Fear & Greed at 7 after the failed $46,492 breakdown means crowded shorts fuel a reclaim of $48,000.

Character count: **124 characters** (single line, no leading/trailing
space).

Context behind the call (13 Dec 2026): BTC traded near
$47,600–$47,800 after falling on 10 Dec from ~$50,432 to ~$46,920 and
bouncing off ~$46,407–$46,492 lows, with Fear & Greed at 7 (Extreme
Fear), a 9-week losing streak, and $48,000 as the resistance being
tested. The number sits modestly above $48,000 — a reclaim plus short
covering, not a euphoric breakout.

## Self-judge notes (3 rounds)

Judge criteria, in order: concrete reasoning, clarity, signal over
hype, exact checkable number.

### Round 1 — candidate pool

1. "$52,000 by Friday, Bitcoin always bounces hardest when everyone
   gives up." — Rejected: pure sentiment slogan, no checkable level or
   mechanism, and the number assumes a full reversal to above the
   prior ~$50,432 area within five days. Hype over signal.
2. "$46,000 on Fri Dec 18 — the 9-week losing streak rolls on and
   $48,000 caps every bounce." — Rejected: it bets on the streak
   continuing while ignoring that price already bounced off
   $46,407–$46,492; it never explains why the breakdown that just
   failed should succeed on the next try.
3. "$47,800 on Fri Dec 18 — nobody wants to commit before the weekly
   close." — Rejected: a flat, indecisive number with a vague reason;
   it reads as a shrug, not a call, and gives the judge nothing
   concrete to reward.
4. "$49,900 on Fri Dec 18 — extreme fear unwinds straight back to the
   $50,000 magnet." — Rejected: directionally plausible but overshoots;
   after a 9-week losing streak, assuming a near-full retracement in
   five days needs a catalyst the line does not name.
5. "$48,000 on Fri Dec 18 — price pins to the obvious resistance."
   — Rejected: a round number sitting exactly on resistance is the
   least informative exact figure possible; it predicts a touch, not
   an outcome, and has no positioning logic.
6. "$47,200 on Fri Dec 18 — $48,000 rejects again and late longs from
   the bounce get flushed." — Runner-up: concrete level, real
   mechanism, defensible. It loses because it needs fresh sellers to
   appear after a failed breakdown at extreme fear, when the tape
   (bounce off the lows, sentiment at 7) says the crowded side is
   short, not long.
7. "$48,650 on Fri Dec 18 — Fear & Greed at 7 after the failed $46,492
   breakdown means crowded shorts fuel a reclaim of $48,000."
   — Winner: one exact number modestly above the tested resistance,
   one positioning reason built only from verified tape (sentiment 7,
   failed breakdown at a named level), and a clear causal chain from
   crowded shorts to the $48,000 reclaim.

### Round 2 — improving the winner

- Added the explicit date ("Fri Dec 18") so the number is checkable
  against a specific Friday, not a floating "next Friday."
- Replaced a generic "support held" with the exact failed-breakdown
  level, "$46,492" — a concrete, verifiable price rather than an
  adjective.
- Kept exactly one reason (positioning: crowded shorts into extreme
  fear) and cut every secondary argument — no ETF flows, no macro
  dates, nothing unverifiable. One reason, stated once.
- Set the number at $48,650 rather than $48,000 or $49,000+: high
  enough that a reclaim plus covering has visibly happened, low
  enough to stay honest after a 9-week losing streak. Roughly 2%
  above the $47,600–$47,800 tape is a relief move, not a fantasy.
- Swapped "will reclaim" for "fuel a reclaim" so the verb carries the
  mechanism (shorts as fuel) instead of a bare prediction.

### Round 3 — word-by-word check

- "$48,650" — exact, checkable, non-round. Good.
- "on Fri Dec 18" — pins the claim to the named Friday. Good.
- "—" — clean break between number and reason. Good.
- "Fear & Greed at 7" — a verified, dated sentiment reading, not a
  mood claim. Good.
- "after the failed $46,492 breakdown" — the concrete tape event; the
  level is named so a reader can check it. Good.
- "means crowded shorts" — the positioning inference, stated plainly
  as an inference ("means"), not dressed up as data. Good.
- "fuel a reclaim of $48,000." — mechanism plus the exact resistance
  level being reclaimed; ends the causal chain at a checkable price.
  Good.
- No range, no direction-only hedge, no second reason, no hype words
  ("moon", "massive", "inevitable"). 124 characters, one line.

Ship verdict: **ship it.** The line gives an exact number for a named
date and exactly one concrete, tape-based reason, with the causal
chain visible in a single read — concrete reasoning first, clarity
second, zero hype.
