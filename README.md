# jagex

jagex exists because interest summary on monetary amounts kept going wrong in our scripts.

Interest summary checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m jagex sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: currencies have different minor units: JPY has none, KWD has three; and separately, a symbol like $ is shared by many currencies.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- Rounding rules (half-even vs half-up) change totals.
- Splitting an amount three ways must place the leftover cent somewhere.
- ISO 4217 codes change when currencies are redenominated.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated.

## Example run

```
[WARN] jagex amount=1 currencies have different minor units: JPY has none, KWD has
[OK] jagex amount=2 a symbol like $ is shared by many currencies
[FIXABLE] jagex amount=3 floating-point arithmetic cannot represent most decimal cent
[OK] jagex amount=4 rounding rules (half-even vs half-up) change totals
[FIXABLE] jagex amount=5 splitting an amount three ways must place the leftover cent 
[FIXABLE] jagex amount=6 ISO 4217 codes change when currencies are redenominated
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jagex only handles interest summary for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
