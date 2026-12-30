# rovuv

Use rovuv when you want escape lint on INI and config files to fail loudly in CI instead of quietly in production.

Escape lint checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m rovuv sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: there is no INI standard; every parser picks its own comment and escape rules; and separately, inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Section names may or may not be case-sensitive.
- Repeated keys either override, append or raise, depending on the library.
- Keys outside any section are accepted by some parsers and rejected by others.
- Line continuation with leading whitespace is a Python configparser feature.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

There is no INI standard; every parser picks its own comment and escape rules. Inline comments after a value are part of the value for some parsers. Section names may or may not be case-sensitive. Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[FIXABLE] rovuv setting=1 there is no INI standard; every parser picks its own comment
[OK] rovuv setting=2 inline comments after a value are part of the value for some
[OK] rovuv setting=3 section names may or may not be case-sensitive
[OK] rovuv setting=4 repeated keys either override, append or raise, depending on
[FIXABLE] rovuv setting=5 keys outside any section are accepted by some parsers and re
[FIXABLE] rovuv setting=6 line continuation with leading whitespace is a Python config
[FIXABLE] rovuv setting=7 there is no INI standard; every parser picks its own comment
[WARN] rovuv setting=8 inline comments after a value are part of the value for some
[FIXABLE] rovuv setting=9 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## xiwiv

xiwiv handles flow diff for YAML documents with no configuration and no third-party packages.

xiwiv only handles flow diff for YAML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## fiziw

fiziw: point it at your email addresses and headers, get a list of return diff findings, nothing more.

fiziw only handles return diff for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## powez

powez exists because rel watch on file paths kept going wrong in our scripts.

What goes wrong in practice: Windows accepts both slashes but some APIs only one; and separately, path length limits differ between systems and APIs.

- Case-insensitive file systems make Readme.md and README.md collide.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Reserved names like CON and NUL cannot be files on Windows.

Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Case-insensitive file systems make Readme.md and README.md collide. Unicode file names may be stored in NFC or NFD depending on the OS. Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file.

powez only handles rel watch for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## nexel

Use nexel when you want jwks sort on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Exp, nbf and iat are seconds since the epoch, not milliseconds. That alone justifies a check. Add the fact that HS256 and RS256 confusion lets a public key be used as an HMAC secret.

- Clock skew between issuer and verifier needs a small leeway.
- Alg none must be rejected, or anyone can forge a token.
- The payload is only encoded, not encrypted, unless it is a JWE.

Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Alg none must be rejected, or anyone can forge a token. The payload is only encoded, not encrypted, unless it is a JWE. Base64url drops padding, so standard base64 decoders may fail.

## mohul

I wrote mohul after the third time haversine count in geographic coordinates broke a release; it is one Python file.

mohul only handles haversine count for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
