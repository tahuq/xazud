# Using qajax

This usage guide shows how to run qajax on XML documents, from a one-off text check check to a step in a CI job.

```sh
npx qajax sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
