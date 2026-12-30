# wezek

wezek validates monetary amounts for crypto score and reports problems in a stable, sortable format.

Crypto score checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m wezek sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Currencies have different minor units: JPY has none, KWD has three. That alone justifies a check. Add the fact that splitting an amount three ways must place the leftover cent somewhere.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- A symbol like $ is shared by many currencies.
- Rounding rules (half-even vs half-up) change totals.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N amounts |

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. A symbol like $ is shared by many currencies. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[WARN] wezek amount=1 currencies have different minor units: JPY has none, KWD has
[OK] wezek amount=2 splitting an amount three ways must place the leftover cent 
[FIXABLE] wezek amount=3 ISO 4217 codes change when currencies are redenominated
[FIXABLE] wezek amount=4 floating-point arithmetic cannot represent most decimal cent
[OK] wezek amount=5 a symbol like $ is shared by many currencies
[OK] wezek amount=6 rounding rules (half-even vs half-up) change totals
[WARN] wezek amount=7 currencies have different minor units: JPY has none, KWD has
[OK] wezek amount=8 splitting an amount three ways must place the leftover cent 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
