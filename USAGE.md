# Using rowiq

This usage guide shows how to run rowiq on media types, from a one-off text check check to a step in a CI job.

```sh
npx rowiq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
