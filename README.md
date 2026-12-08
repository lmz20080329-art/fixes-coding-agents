# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=badge&utm_campaign=fixes-coding-agents)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/lmz20080329-art/fixes-coding-agents/rank.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=fixes-coding-agents)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/lmz20080329-art/fixes-coding-agents/reward.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=badge&utm_campaign=fixes-coding-agents)

Entry for the make.fun bounty
[One Sentence That Fixes Coding Agents](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

## The sentence

> Never declare a task done until you have run the project's tests and pasted their passing output; anything untested is unverified, not finished.

A single system-prompt line (144 characters) aimed at the failure mode coding
agents hit most often: declaring work finished without ever verifying it.
It names the exact behavior — run the project's tests and paste their passing
output before claiming done — and it closes the loop by relabelling anything
untested as unverified rather than finished. It is written to be pasted into a
system prompt or `CLAUDE.md` unchanged.

## How it works

`main.ts` writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.
