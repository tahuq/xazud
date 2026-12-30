# gatox

gatox exists because iss trace on JSON Web Tokens kept going wrong in our scripts.

Iss trace checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: alg none must be rejected, or anyone can forge a token; and separately, clock skew between issuer and verifier needs a small leeway.

## Quick start

```sh
python -m gatox sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Base64url drops padding, so standard base64 decoders may fail.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail. The payload is only encoded, not encrypted, unless it is a JWE. Exp, nbf and iat are seconds since the epoch, not milliseconds.

## Example run

```
[FIXABLE] gatox token=1 alg none must be rejected, or anyone can forge a token
[FIXABLE] gatox token=2 clock skew between issuer and verifier needs a small leeway
[OK] gatox token=3 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] gatox token=4 base64url drops padding, so standard base64 decoders may fai
[OK] gatox token=5 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] gatox token=6 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] gatox token=7 alg none must be rejected, or anyone can forge a token
[FIXABLE] gatox token=8 clock skew between issuer and verifier needs a small leeway
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gatox only handles iss trace for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
