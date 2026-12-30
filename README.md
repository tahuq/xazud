# nadas

Use nadas when you want kid diff on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Kid diff checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: base64url drops padding, so standard base64 decoders may fail; and separately, clock skew between issuer and verifier needs a small leeway.

## Quick start

```sh
python -m nadas sample.jwt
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
- The payload is only encoded, not encrypted, unless it is a JWE.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tokens |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Base64url drops padding, so standard base64 decoders may fail. Clock skew between issuer and verifier needs a small leeway. HS256 and RS256 confusion lets a public key be used as an HMAC secret. The payload is only encoded, not encrypted, unless it is a JWE. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[WARN] nadas token=1 base64url drops padding, so standard base64 decoders may fai
[WARN] nadas token=2 clock skew between issuer and verifier needs a small leeway
[OK] nadas token=3 HS256 and RS256 confusion lets a public key be used as an HM
[OK] nadas token=4 the payload is only encoded, not encrypted, unless it is a J
[WARN] nadas token=5 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] nadas token=6 alg none must be rejected, or anyone can forge a token
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nadas only handles kid diff for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest token that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
