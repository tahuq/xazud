# Using mozan

This usage guide shows how to run mozan on monetary amounts, from a one-off minor units check to a step in a CI job.

```sh
npx mozan sample.money
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.money"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
