# bixup

bixup exists because iss stats on JSON Web Tokens kept going wrong in our scripts.

Iss stats checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m bixup sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## The problem

Edge cases drive this project. Example one: HS256 and RS256 confusion lets a public key be used as an HMAC secret. Example two: clock skew between issuer and verifier needs a small leeway.

## Checks

- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- The payload is only encoded, not encrypted, unless it is a JWE.
- Alg none must be rejected, or anyone can forge a token.

## Common questions

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[FIXABLE] bixup token=1 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] bixup token=2 clock skew between issuer and verifier needs a small leeway
[OK] bixup token=3 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] bixup token=4 the payload is only encoded, not encrypted, unless it is a J
[WARN] bixup token=5 alg none must be rejected, or anyone can forge a token
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bixup only handles iss stats for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
