# rocut

rocut checks log files for field watch problems and prints a short, stable report you can diff in CI.

rocut: compact log utility for field watch (python)


## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m rocut input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Example report

```
rocut: line 1: warn - time zones are often implied rather than written
rocut: line 2: ok - timestamps come in several formats in the same file once ser
rocut: line 3: ok - multi-line stack traces break line-oriented tools
rocut: line 4: ok - log rotation can split one event across two files
rocut: line 5: fix - ANSI colour codes end up in files when a TTY is detected wro
rocut: line 6: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
rocut: line 7: fix - time zones are often implied rather than written
```
