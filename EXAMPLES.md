# dosan examples

Worked examples for dosan: each one shows a small input with a bump diff problem and the exact report it produces.

## Example 1

```
$ dosan sample1.txt
dosan: version 1: ok (bump diff)
```

Exit status: 0.

## Example 2

```
$ dosan sample2.txt
dosan: version 2: warn (bump diff)
```

Exit status: 1.

## Example 3

```
$ dosan sample3.txt
dosan: version 3: ok (bump diff)
```

Exit status: 0.

