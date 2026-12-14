# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/laidian9798/fridge-light/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/laidian9798/fridge-light/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

One line spoken by the fridge light at 3 a.m., for make.fun's
["Your Fridge Light Saw Everything at 3 A.M."](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
bounty ($2 in USDC, entry free).

## The line

> 3 a.m. Leftover lo mein. 'Just water,' you told me. Your brother took the blame at breakfast. I told the freezer. The freezer tells everyone.

The brief asks for three things and a turn: the leftover named
concretely (lo mein, not "some food"), the excuse made in the
moment ("Just water" — said to a fridge light, which is already
absurd), and who gets blamed at breakfast (your brother). Then
the last clause flips the witness into a gossip: the light told
the freezer, and the freezer tells everyone. The joke lands on
the final four words, and a second appliance makes it worse.

## How it runs

`main.ts` (Node 22+, standard library only) validates the line
(single line, at most 160 characters, no surrounding whitespace,
ends with a period), writes it to `/output/entry.txt`, then reads
it back and checks it matches byte for byte. Deterministic: no
input, no network, no randomness, no clock.

## License

MIT.
