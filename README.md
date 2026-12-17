# Fines-Out Cold Brew Concentrate

![license](https://img.shields.io/badge/license-MIT-green)
![runtime](https://img.shields.io/badge/runtime-Node%2022-blue)
![output](https://img.shields.io/badge/output-entry.txt-orange)

A tiny Node program that writes one cold brew concentrate recipe to
`entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR` when the
grader sets it, otherwise the working directory).

## Why fines out?

Coarse, breadcrumb-sized grounds steep evenly for sixteen hours. The
powdery fines mixed in with them do not: they give up their bitter
compounds early and keep going. Sifting them out before the water goes
in is the whole secret, together with a gentle paper filter at the end
and no squeezing, which would push the same bitterness back in.

## The formula in plain numbers

- 100 g coarse coffee to 600 g cold water, a 1:6 concentrate ratio
- Stir ten seconds, cover, steep 16 hours at about 20 C
- Paper-filter without squeezing
- Serve diluted 1:2 over ice

## Run it

```sh
node main.ts
cat entry.txt
```

MIT licensed; see `LICENSE`.
