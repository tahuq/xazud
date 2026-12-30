# botoj

Use botoj when you want nbf diff on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Nbf diff checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m botoj sample.jwt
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
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## The problem

Alg none must be rejected, or anyone can forge a token. That alone justifies a check. Add the fact that base64url drops padding, so standard base64 decoders may fail.

## Checks

- Clock skew between issuer and verifier needs a small leeway.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Alg none must be rejected, or anyone can forge a token. Base64url drops padding, so standard base64 decoders may fail. Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. The payload is only encoded, not encrypted, unless it is a JWE.

## Example run

```
[WARN] botoj token=1 alg none must be rejected, or anyone can forge a token
[FIXABLE] botoj token=2 base64url drops padding, so standard base64 decoders may fai
[OK] botoj token=3 clock skew between issuer and verifier needs a small leeway
[FIXABLE] botoj token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] botoj token=5 HS256 and RS256 confusion lets a public key be used as an HM
[OK] botoj token=6 the payload is only encoded, not encrypted, unless it is a J
[WARN] botoj token=7 alg none must be rejected, or anyone can forge a token
[WARN] botoj token=8 base64url drops padding, so standard base64 decoders may fai
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
