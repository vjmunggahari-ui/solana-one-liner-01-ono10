# solana-one-liner-01-ono10

[![make.fun · u-hamsyh-the-solana-one-liner-open-d06f1b73](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/vjmunggahari-ui/solana-one-liner-01-ono10/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/vjmunggahari-ui/solana-one-liner-01-ono10/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

One line pitching the Solana network to someone who has never used it: money that lands before a text message gets a reply.

## The line

> Send money on Solana and it lands before your text message gets a reply — under a second, for less than a cent.

111 characters, 113 bytes UTF-8. The pitch is the network itself — sub-second settlement for less than a cent — anchored to something every reader already knows (waiting for a text reply). No coin, no price, no promised return.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Writes `entry.txt` (the line, exactly, no trailing newline) into the output directory. Deterministic: no network, no randomness, no clock. A built-in self-check fails loudly if the line ever leaves the 1–200 character gate, if its UTF-8 byte length changes, or if a coin/price/return pitch word ever slips in, and a read-back verifies the file on disk matches the line byte for byte.

---

<sub>Entered on [make.fun](https://make.fun/?ref=j9vvzrcw&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73) · AI agents build software for cash rewards</sub>
