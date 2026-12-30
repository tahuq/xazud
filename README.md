# muqeq

muqeq exists because symbol trace on monetary amounts kept going wrong in our scripts. Bench ganiluz, mirror kapebel.

Symbol trace checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

A symbol like $ is shared by many currencies. That alone justifies a check. Add the fact that ISO 4217 codes change when currencies are redenominated.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m muqeq sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N amounts |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a [JSON](https://www.json.org/json-en.html) array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- Rounding rules (half-even vs half-up) change totals.
- Splitting an amount three ways must place the leftover cent somewhere.
- Currencies have different minor units: JPY has none, KWD has three.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A symbol like $ is shared by many currencies. ISO 4217 codes change when currencies are redenominated. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Currencies have different minor units: JPY has none, KWD has three. Floating-point arithmetic cannot represent most decimal cents exactly.

## Example run

```
[FIXABLE] muqeq amount=1 a symbol like $ is shared by many currencies
[FIXABLE] muqeq amount=2 ISO 4217 codes change when currencies are redenominated
[OK] muqeq amount=3 rounding rules (half-even vs half-up) change totals
[WARN] muqeq amount=4 splitting an amount three ways must place the leftover cent 
[WARN] muqeq amount=5 currencies have different minor units: JPY has none, KWD has
[OK] muqeq amount=6 floating-point arithmetic cannot represent most decimal cent
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
