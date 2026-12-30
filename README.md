# melux

melux validates JSON Web Tokens for sub scan and reports problems in a stable, sortable format.

Sub scan checks for JSON Web Tokens (python, single file, no dependencies)

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

```sh
python -m melux sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Edge cases drive this project. Example one: clock skew between issuer and verifier needs a small leeway. Example two: the payload is only encoded, not encrypted, unless it is a JWE.

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

- Alg none must be rejected, or anyone can forge a token.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Base64url drops padding, so standard base64 decoders may fail.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tokens |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

No automatic repair of broken tokens; they are listed instead.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

Pull requests should add a test that fails before the fix.

Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. Exp, nbf and iat are seconds since the epoch, not milliseconds. Base64url drops padding, so standard base64 decoders may fail. HS256 and RS256 confusion lets a public key be used as an HMAC secret.

```
[WARN] melux token=1 clock skew between issuer and verifier needs a small leeway
[FIXABLE] melux token=2 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] melux token=3 alg none must be rejected, or anyone can forge a token
[OK] melux token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] melux token=5 base64url drops padding, so standard base64 decoders may fai
[OK] melux token=6 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] melux token=7 clock skew between issuer and verifier needs a small leeway
[FIXABLE] melux token=8 the payload is only encoded, not encrypted, unless it is a J
[OK] melux token=9 alg none must be rejected, or anyone can forge a token
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Stable ordering of results. Fails closed; options open it up. Results on stdout, errors on stderr.

- 0.1.0 published as a GitHub release.
