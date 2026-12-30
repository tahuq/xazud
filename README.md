# qepoc

qepoc exists because jti map on JSON Web Tokens kept going wrong in our scripts.

Jti map checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m qepoc sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: alg none must be rejected, or anyone can forge a token; and separately, clock skew between issuer and verifier needs a small leeway.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Base64url drops padding, so standard base64 decoders may fail.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail. Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. The payload is only encoded, not encrypted, unless it is a JWE.

## Example run

```
[FIXABLE] qepoc token=1 alg none must be rejected, or anyone can forge a token
[WARN] qepoc token=2 clock skew between issuer and verifier needs a small leeway
[FIXABLE] qepoc token=3 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] qepoc token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] qepoc token=5 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] qepoc token=6 the payload is only encoded, not encrypted, unless it is a J
[WARN] qepoc token=7 alg none must be rejected, or anyone can forge a token
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qepoc only handles jti map for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
