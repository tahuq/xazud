# nenab

This repository holds nenab, a dependency-free Python helper that makes eol summary on CSV files predictable.

nenab: compact csv utility for eol summary (python)


## Usage

```sh
python -m nenab input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Example report

```
nenab: row 1: warn - Excel adds a BOM and may use semicolons in some locales
nenab: row 2: fix - header names often differ only in case, spaces or punctuatio
nenab: row 3: fix - empty trailing columns change the field count per row
nenab: row 4: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
nenab: row 5: ok - mixed line endings appear when files are concatenated
nenab: row 6: warn - numeric-looking IDs lose leading zeros when opened in spread
nenab: row 7: fix - Excel adds a BOM and may use semicolons in some locales
nenab: row 8: ok - header names often differ only in case, spaces or punctuatio
nenab: row 9: ok - empty trailing columns change the field count per row
```
