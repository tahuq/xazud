# Using qoqez

This usage guide shows how to run qoqez on XML documents, from a one-off dtd report check to a step in a CI job.

```sh
npx qoqez sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
