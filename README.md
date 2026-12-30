# hilux

hilux exists because interest summary on monetary amounts kept going wrong in our scripts.

Interest summary checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m hilux sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: a symbol like $ is shared by many currencies; and separately, currencies have different minor units: JPY has none, KWD has three.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Splitting an amount three ways must place the leftover cent somewhere.
- Floating-point arithmetic cannot represent most decimal cents exactly.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N amounts |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A symbol like $ is shared by many currencies. Currencies have different minor units: JPY has none, KWD has three. ISO 4217 codes change when currencies are redenominated. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[OK] hilux amount=1 a symbol like $ is shared by many currencies
[FIXABLE] hilux amount=2 currencies have different minor units: JPY has none, KWD has
[OK] hilux amount=3 ISO 4217 codes change when currencies are redenominated
[OK] hilux amount=4 splitting an amount three ways must place the leftover cent 
[OK] hilux amount=5 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] hilux amount=6 rounding rules (half-even vs half-up) change totals
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hilux only handles interest summary for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
