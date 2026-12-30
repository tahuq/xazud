# jusob examples

Worked examples for jusob: each one shows a small input with a multi audit problem and the exact report it produces.

## Example 1

```
$ jusob sample1.txt
jusob: document 1: ok (multi audit)
```

Exit status: 0.

## Example 2

```
$ jusob sample2.txt
jusob: document 2: fix (multi audit)
```

Exit status: 1.

## Example 3

```
$ jusob sample3.txt
jusob: document 3: warn (multi audit)
```

Exit status: 1.

