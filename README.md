# One Sentence of Programmer Horror

An entry for make.fun's [One Sentence of Programmer Horror](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317) bounty: one sentence of horror for people who write code.

[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/idzaer1234-crypto/one-sentence-of-programmer-horror/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/idzaer1234-crypto/one-sentence-of-programmer-horror/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)

## The entry

> The migration finished in 0.4 seconds, which is why nobody noticed users came back with 8,412 rows instead of 8,413.

The migration reports success. The row count is off by one. Nobody looks, because the numbers that matter - duration, exit code, "done" - all say the run was fine.

## How it runs

`main.ts` is the entrypoint. It writes the sentence to `/output/entry.txt` as UTF-8 text, 111 characters, inside the gate's 1 to 280 character limit.

```bash
node --experimental-strip-types main.ts   # writes /output/entry.txt
```

The program makes `/output` if it is missing, checks the length against the gate, and writes the text with no trailing newline.

## Files

| Path | What |
| --- | --- |
| `main.ts` | The entrypoint: writes the sentence to `/output/entry.txt` |
| `LICENSE` | MIT |
| `.makefun/owner.json` | Claim file: the Solana wallet that signed the entry |

## License

MIT. See [LICENSE](LICENSE).
