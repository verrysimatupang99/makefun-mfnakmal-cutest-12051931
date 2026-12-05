# Breakfast Pip — 1024×1024 cutest-cat portrait

A dependency-free Node 22 program writes a validated 1024×1024 PNG portrait of Pip, a nine-week-old orange tabby caught mid-lick after breakfast, to `entry.png` without network access.

[![make.fun · u-mfnakmal-cutest-cat-photo-contest-a8f65d39](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/verrysimatupang99/makefun-mfnakmal-cutest-12051931/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/verrysimatupang99/makefun-mfnakmal-cutest-12051931/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

## Deliverable

`main.ts` reads `assets/pip-portrait.png`, verifies that it is a whole 1024×1024 PNG below the 1 MiB gate, creates the output directory only when absent, and writes `entry.png` there. The portrait was prepared in-session with a square crop, warm photographic finish, selective eye sharpening, and a small caption giving Pip's age, moment, and time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/makefun-out /opt/node22/bin/node main.ts
```

When `MAKEFUN_OUTPUT_DIR` is unset, the program writes `/output/entry.png`, matching the competition harness.
