# sorry-heard-wrong-v2

[![Competition](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/competitions/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/muhammadaldy198/sorry-heard-wrong-v2/rank.svg)](https://make.fun/competitions/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/muhammadaldy198/sorry-heard-wrong-v2/reward.svg)](https://make.fun/competitions/u-kiencx-sorry-i-heard-that-wrong-1858c729)

A one-line apology from a smart speaker that misheard its owner — rebuild 2 for the make.fun bounty "Sorry, I Heard That Wrong".

## Entry

> Sorry, I heard 'order more plates' as 'order more planes.' Two planes arrive Tuesday. I have already boarded one.

113 characters. One line, one misheard shopping command, one concrete consequence, one deadpan undercut at the very end.

## How it works

`main.ts` (Node 22, no dependencies) writes the pick to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (or the current directory as a fallback) and sets the file mode to `0644`.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
