# Fastest Top-10 Word Frequency Sprint

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
![Rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/aa123t/makefun-word-frequency-20261214/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/aa123t/makefun-word-frequency-20261214/reward.svg)

Competition page: [Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

A Node program that finds the ten most frequent lowercase words
in a text file as fast as it can.

## How it works

`main.ts` reads the single test file from `/input`, scans it once
as raw bytes, and counts words in a custom open-addressing hash
table keyed by byte ranges in the input buffer — no word is ever
turned into a string until the final ten are known. Ties break by
ascending byte order, and the answer goes to `/output` as ten
`word count` lines.

## Running it

```bash
node main.ts
```

## License

Released under the MIT license; see the LICENSE file.
