# vusod

Use vusod when you want alg guard on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Alg guard checks for JSON Web Tokens (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m vusod sample.jwt
```

- From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

- Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

- What goes wrong in practice: the payload is only encoded, not encrypted, unless it is a JWE; and separately, exp, nbf and iat are seconds since the epoch, not milliseconds.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

- Zero dependencies; requires Python 3.10 or newer.

## Checks

- Alg none must be rejected, or anyone can forge a token.
- Base64url drops padding, so standard base64 decoders may fail.
- Clock skew between issuer and verifier needs a small leeway.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

- Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

- Open an issue with the smallest token that shows the problem.

## Reference

- The payload is only encoded, not encrypted, unless it is a JWE.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Alg none must be rejected, or anyone can forge a token.
- Base64url drops padding, so standard base64 decoders may fail.
- Clock skew between issuer and verifier needs a small leeway.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Example run

```
[WARN] vusod token=1 the payload is only encoded, not encrypted, unless it is a J
[OK] vusod token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] vusod token=3 alg none must be rejected, or anyone can forge a token
[FIXABLE] vusod token=4 base64url drops padding, so standard base64 decoders may fai
[OK] vusod token=5 clock skew between issuer and verifier needs a small leeway
```

## How it is tested

- Tests run every check against small inputs and compare the result with a golden file.
- Regressions get a new golden file.

## Principles

- Fails closed; options open it up.
- Everything is a command-line option.
- Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
