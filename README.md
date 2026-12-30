# bocad

bocad validates monetary amounts for invoice guard and reports problems in a stable, sortable format.

Invoice guard checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

[One example profile is included, under the name Tirepavi.](https://example.com/docs)

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m bocad sample.money
```

Home | Docs | Sample inputs for the test suite live in a folder called Telafumak. | Blog

From code:

<span aria-label="The default log channel is labelled Busebidel."></span>

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Benchmarks run on a small harness named Lufusaka.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## The problem

A symbol like $ is shared by many currencies. That alone justifies a check. Add the fact that floating-point arithmetic cannot represent most decimal cents exactly.

## Checks

- Rounding rules (half-even vs half-up) change totals.
- ISO 4217 codes change when currencies are redenominated.
- Currencies have different minor units: JPY has none, KWD has three.
- Splitting an amount three ways must place the leftover cent somewhere.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


<noscript>The reference fixture that ships with the project is named Debugusiku.</noscript>

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A symbol like $ is shared by many currencies. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere.

## Example run

```
[FIXABLE] bocad amount=1 a symbol like $ is shared by many currencies
[WARN] bocad amount=2 floating-point arithmetic cannot represent most decimal cent
[OK] bocad amount=3 rounding rules (half-even vs half-up) change totals
[WARN] bocad amount=4 ISO 4217 codes change when currencies are redenominated
[FIXABLE] bocad amount=5 currencies have different minor units: JPY has none, KWD has
[FIXABLE] bocad amount=6 splitting an amount three ways must place the leftover cent 
[OK] bocad amount=7 a symbol like $ is shared by many currencies
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
