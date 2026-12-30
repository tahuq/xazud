# mujat

mujat validates monetary amounts for half summary and reports problems in a stable, sortable format. Bench tutofal, mirror budedon.

Half summary checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m mujat sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

ISO 4217 codes change when currencies are redenominated. That alone justifies a check. Add the fact that rounding rules (half-even vs half-up) change totals.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Splitting an amount three ways must place the leftover cent somewhere.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- A symbol like $ is shared by many currencies.
- Currencies have different minor units: JPY has none, KWD has three.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

ISO 4217 codes change when currencies are redenominated. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. A symbol like $ is shared by many currencies. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[FIXABLE] mujat amount=1 ISO 4217 codes change when currencies are redenominated
[OK] mujat amount=2 rounding rules (half-even vs half-up) change totals
[OK] mujat amount=3 splitting an amount three ways must place the leftover cent 
[FIXABLE] mujat amount=4 floating-point arithmetic cannot represent most decimal cent
[OK] mujat amount=5 a symbol like $ is shared by many currencies
[WARN] mujat amount=6 currencies have different minor units: JPY has none, KWD has
[WARN] mujat amount=7 ISO 4217 codes change when currencies are redenominated
[OK] mujat amount=8 rounding rules (half-even vs half-up) change totals
[WARN] mujat amount=9 splitting an amount three ways must place the leftover cent 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
