# qiqek

qiqek validates JSON Web Tokens for kid audit and reports problems in a stable, sortable format.

Kid audit checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: HS256 and RS256 confusion lets a public key be used as an HMAC secret; and separately, clock skew between issuer and verifier needs a small leeway.

## Quick start

```sh
python -m qiqek sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Base64url drops padding, so standard base64 decoders may fail.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail. Exp, nbf and iat are seconds since the epoch, not milliseconds. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[FIXABLE] qiqek token=1 HS256 and RS256 confusion lets a public key be used as an HM
[OK] qiqek token=2 clock skew between issuer and verifier needs a small leeway
[OK] qiqek token=3 base64url drops padding, so standard base64 decoders may fai
[WARN] qiqek token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] qiqek token=5 the payload is only encoded, not encrypted, unless it is a J
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qiqek only handles kid audit for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest token that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
