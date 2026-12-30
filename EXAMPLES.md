# semux examples

Worked examples for semux: each one shows a small input with a meta charset problem and the exact report it produces.

## Example 1

```
$ semux sample1.txt
semux: tag 1: warn (meta charset)
```

Exit status: 1.

## Example 2

```
$ semux sample2.txt
semux: tag 2: warn (meta charset)
```

Exit status: 1.

## Example 3

```
$ semux sample3.txt
semux: tag 3: ok (meta charset)
```

Exit status: 0.

