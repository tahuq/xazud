# quwan

Use quwan when you want half guard on monetary amounts to fail loudly in CI instead of quietly in production.

Half guard checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: a symbol like $ is shared by many currencies; and separately, ISO 4217 codes change when currencies are redenominated.

## Quick start

```sh
python -m quwan sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Currencies have different minor units: JPY has none, KWD has three.
- Splitting an amount three ways must place the leftover cent somewhere.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- Rounding rules (half-even vs half-up) change totals.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A symbol like $ is shared by many currencies. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[WARN] quwan amount=1 a symbol like $ is shared by many currencies
[OK] quwan amount=2 ISO 4217 codes change when currencies are redenominated
[OK] quwan amount=3 currencies have different minor units: JPY has none, KWD has
[OK] quwan amount=4 splitting an amount three ways must place the leftover cent 
[OK] quwan amount=5 floating-point arithmetic cannot represent most decimal cent
[OK] quwan amount=6 rounding rules (half-even vs half-up) change totals
[WARN] quwan amount=7 a symbol like $ is shared by many currencies
[OK] quwan amount=8 ISO 4217 codes change when currencies are redenominated
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

quwan only handles half guard for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
