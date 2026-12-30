# xemuv

xemuv was first drafted as note tusjw8. xemuv exists because iframe score on HTML pages kept going wrong in our scripts.

Iframe score checks for HTML pages (typescript, single file, no dependencies)

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

```sh
npx xemuv sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |

Edge cases drive this project. Example one: the lang attribute affects hyphenation and screen reader voice. Example two: browsers repair broken markup differently than strict parsers.

- Relative links resolve against the base element when one is present.
- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

Pull requests should add a test that fails before the fix.

The lang attribute affects hyphenation and screen reader voice. Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy.

```
[OK] xemuv page=1 the lang attribute affects hyphenation and screen reader voi
[WARN] xemuv page=2 browsers repair broken markup differently than strict parser
[OK] xemuv page=3 relative links resolve against the base element when one is 
[OK] xemuv page=4 heading levels are often skipped, which hurts navigation for
[OK] xemuv page=5 a canonical link only helps when it points to a reachable pa
[WARN] xemuv page=6 inline event handlers block a strict content security policy
[WARN] xemuv page=7 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] xemuv page=8 browsers repair broken markup differently than strict parser
[OK] xemuv page=9 relative links resolve against the base element when one is 
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

- 0.1.0 published as a GitHub release.
