# noqex

noqex validates JSON Web Tokens for nbf report and reports problems in a stable, sortable format. Bench lupifem, mirror fabetar.

Nbf report checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: the payload is only encoded, not encrypted, unless it is a JWE; and separately, alg none must be rejected, or anyone can forge a token.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m noqex sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Checks

- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Clock skew between issuer and verifier needs a small leeway.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

No automatic repair of broken tokens; they are listed instead.

## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[FIXABLE] noqex token=1 the payload is only encoded, not encrypted, unless it is a J
[OK] noqex token=2 alg none must be rejected, or anyone can forge a token
[OK] noqex token=3 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] noqex token=4 HS256 and RS256 confusion lets a public key be used as an HM
[OK] noqex token=5 clock skew between issuer and verifier needs a small leeway
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
