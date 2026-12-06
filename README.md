# The Friday Ship Lie-Off — Variant A

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/gshop0164-commits/s6d-ship-a/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/gshop0164-commits/s6d-ship-a/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line, at most 140 characters: the lie you tell on a Friday about shipping.

## The line (variant A — basically done)

> It's basically done — just one tiny deploy left, and by tiny I mean the entire database migration I haven't started.

## How it works

`main.ts` (Node stdlib only) writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ship-a-out node main.ts
cat /tmp/ship-a-out/entry.txt
```
