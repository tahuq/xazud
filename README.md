# bupuq

Use bupuq when you want aud summary on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Aud summary checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: exp, nbf and iat are seconds since the epoch, not milliseconds. Example two: HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m bupuq sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Checks

- Base64url drops padding, so standard base64 decoders may fail.
- Clock skew between issuer and verifier needs a small leeway.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail. Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[OK] bupuq token=1 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] bupuq token=2 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] bupuq token=3 base64url drops padding, so standard base64 decoders may fai
[OK] bupuq token=4 clock skew between issuer and verifier needs a small leeway
[FIXABLE] bupuq token=5 the payload is only encoded, not encrypted, unless it is a J
[OK] bupuq token=6 alg none must be rejected, or anyone can forge a token
[WARN] bupuq token=7 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] bupuq token=8 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] bupuq token=9 base64url drops padding, so standard base64 decoders may fai
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
