# vazeh

vazeh validates INI and config files for global fix and reports problems in a stable, sortable format.

Global fix checks for INI and config files (python, single file, no dependencies)


## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vazeh sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Example run

```
[OK] vazeh setting=1 there is no INI standard; every parser picks its own comment
[WARN] vazeh setting=2 repeated keys either override, append or raise, depending on
[OK] vazeh setting=3 section names may or may not be case-sensitive
[OK] vazeh setting=4 inline comments after a value are part of the value for some
[FIXABLE] vazeh setting=5 keys outside any section are accepted by some parsers and re
[WARN] vazeh setting=6 line continuation with leading whitespace is a Python config
[FIXABLE] vazeh setting=7 there is no INI standard; every parser picks its own comment
```
