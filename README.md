# musij

musij validates monetary amounts for invoice watch and reports problems in a stable, sortable format.

Invoice watch checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m musij sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[OK] musij amount=1 a symbol like $ is shared by many currencies
[OK] musij amount=2 splitting an amount three ways must place the leftover cent 
[FIXABLE] musij amount=3 rounding rules (half-even vs half-up) change totals
[WARN] musij amount=4 floating-point arithmetic cannot represent most decimal cent
[WARN] musij amount=5 ISO 4217 codes change when currencies are redenominated
[OK] musij amount=6 currencies have different minor units: JPY has none, KWD has
[WARN] musij amount=7 a symbol like $ is shared by many currencies
[WARN] musij amount=8 splitting an amount three ways must place the leftover cent 
[WARN] musij amount=9 rounding rules (half-even vs half-up) change totals
```

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.
