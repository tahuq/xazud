# vusek

vusek validates monetary amounts for price count and reports problems in a stable, sortable format.

Price count checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m vusek sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Currencies have different minor units: JPY has none, KWD has three. That alone justifies a check. Add the fact that floating-point arithmetic cannot represent most decimal cents exactly.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Rounding rules (half-even vs half-up) change totals.
- A symbol like $ is shared by many currencies.
- Splitting an amount three ways must place the leftover cent somewhere.
- ISO 4217 codes change when currencies are redenominated.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N amounts |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated.

## Example run

```
[FIXABLE] vusek amount=1 currencies have different minor units: JPY has none, KWD has
[FIXABLE] vusek amount=2 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] vusek amount=3 rounding rules (half-even vs half-up) change totals
[WARN] vusek amount=4 a symbol like $ is shared by many currencies
[WARN] vusek amount=5 splitting an amount three ways must place the leftover cent 
[WARN] vusek amount=6 ISO 4217 codes change when currencies are redenominated
[OK] vusek amount=7 currencies have different minor units: JPY has none, KWD has
[OK] vusek amount=8 floating-point arithmetic cannot represent most decimal cent
[WARN] vusek amount=9 rounding rules (half-even vs half-up) change totals
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
