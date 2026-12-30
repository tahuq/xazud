# wilap

wilap exists because locale count on locale identifiers kept going wrong in our scripts.

Locale count checks for locale identifiers (python, single file, no dependencies)


## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wilap sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Example run

```
[WARN] wilap locale=1 fallback chains decide what a user sees when a translation i
[WARN] wilap locale=2 number formatting swaps comma and period between locales
[FIXABLE] wilap locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] wilap locale=4 plural rules vary: some languages have six plural forms
[OK] wilap locale=5 sorting order depends on locale, not on code point order
[WARN] wilap locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] wilap locale=7 fallback chains decide what a user sees when a translation i
[OK] wilap locale=8 number formatting swaps comma and period between locales
[FIXABLE] wilap locale=9 BCP 47 tags use hyphens while POSIX locales use underscores
```

## Releases

- 0.1.0 published as a GitHub release.
