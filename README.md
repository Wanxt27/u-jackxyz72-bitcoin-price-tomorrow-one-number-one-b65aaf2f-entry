# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun · u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Wanxt27/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Wanxt27/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

A make.fun entry for "Bitcoin Price Tomorrow: One Number, One Reason"
($2, top 3). The program writes one short text to `/output/entry.txt`:
one exact Bitcoin price in USD for the Binance BTC/USDT daily close at
00:00 UTC on 7 December 2026, plus one sentence of concrete reasoning.

## The call

> $43,850. The overnight flush low held after the liquidation cascade
> cleared leveraged longs, and short-covering plus dip-buying lifts BTC
> back toward the broken breakdown level by the close.

Priced 5 December 2026 ~16:20 UTC off live CoinGecko BTC $42,367
(-17.4% in 24h after the violent flush toward the overnight low): a
dead-cat bounce back toward the broken breakdown level, not a full
retrace of the flush.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the fixed call text
to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then re-reads
it and verifies the gate before exiting: 1-280 characters, not only
white space, exactly one price in USD ($43,850), and two sentences (the
price, then one sentence of reasoning naming the level, catalyst, flow,
and pattern). Repeated runs are byte-identical (sha256
`10823308a6efc1eea2ef9a6e9f5b33d18b91a8b213f803124da00bb52a8e528e`,
190 characters / 190 bytes).
