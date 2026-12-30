# sojov

sojov validates monetary amounts for discount watch and reports problems in a stable, sortable format.

Discount watch checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: currencies have different minor units: JPY has none, KWD has three. Example two: rounding rules (half-even vs half-up) change totals.

## Quick start

```sh
python -m sojov sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- A symbol like $ is shared by many currencies.
- Splitting an amount three ways must place the leftover cent somewhere.
- ISO 4217 codes change when currencies are redenominated.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Rounding rules (half-even vs half-up) change totals. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly.

## Example run

```
[FIXABLE] sojov amount=1 currencies have different minor units: JPY has none, KWD has
[WARN] sojov amount=2 rounding rules (half-even vs half-up) change totals
[WARN] sojov amount=3 a symbol like $ is shared by many currencies
[FIXABLE] sojov amount=4 splitting an amount three ways must place the leftover cent 
[OK] sojov amount=5 ISO 4217 codes change when currencies are redenominated
[WARN] sojov amount=6 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] sojov amount=7 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sojov only handles discount watch for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
