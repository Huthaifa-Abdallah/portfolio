---
title: 'Contest problems end at "Accepted". Production code starts there.'
description: 'What six hundred solved problems did and did not prepare me for when I started working on production payment systems.'
pubDate: 2026-07-20
lang: en
draft: false
---

Competitive programming taught me to reason about edge cases before writing a line of code. Six hundred problems in, that instinct is automatic: what happens at zero, at the maximum, when the input is empty, when two events land on the same timestamp.

Then I started working on production payment systems at Amazon, and learned that "Accepted" is where the real questions begin.

A contest problem has a fixed input space and a judge that tells you the truth in two seconds. Production code has neither. Three things I had to learn fast:

**Correct code can still be wrong to ship.** A change that passes every test still goes out behind a feature flag, ramped gradually, watched through metrics and alarms. The question isn't "is this correct?" but "how will I know if it isn't?"

**Reading code is the job.** In contests you only read your own code, and you throw it away after the submission. In a production codebase, I read ten times more code than I write — and code review is where half the learning happens.

**Edge cases have owners.** In a contest, a missed edge case costs a wrong-answer verdict. In payments, someone's money doesn't move. The instinct is the same; the stakes teach you to write the edge case down, test it, and monitor it instead of just handling it.

The overlap is real, though: the discipline of asking "what input breaks this?" transfers directly. It's the follow-up question that's new — "and what happens to the customer when it does?"
