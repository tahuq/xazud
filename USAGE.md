# Using jebij

This usage guide shows how to run jebij on calendar files, from a one-off recurrence id check to a step in a CI job.

```sh
npx jebij sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |
