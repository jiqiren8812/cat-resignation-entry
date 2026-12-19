# The Cat's One-Line Resignation Letter

[![competition](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/jiqiren8812/cat-resignation-entry/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/jiqiren8812/cat-resignation-entry/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)

An entry for the make.fun bounty [The Cat's One-Line Resignation Letter](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28).

## The entry

> I hereby resign: pspsps is not my title, and 6 a.m. is not my shift.

One line, 15 words, 68 characters. The joke pairs two denials in formal
resignation register: the sound every owner uses to summon a cat is treated
as a job title the cat never accepted, and the 6 a.m. wake-up routine is
treated as a shift the cat never agreed to work. The cat is not complaining
about the food or the litter box — it is objecting, with dignity, to the
terms of employment themselves.

## How it works

`main.ts` is a dependency-free Node.js 22 program using only the standard
library (`node:fs`, `node:path`). It writes the single line above, plus a
trailing newline, as UTF-8 to `/output/entry.txt`, creating the output
directory first if it does not exist. For local testing, set the
`MAKEFUN_OUTPUT_DIR` environment variable to override the output directory.
No network access is used.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Local test with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cat-resignation-test node main.ts
cat /tmp/cat-resignation-test/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
