# midox examples

Worked examples for midox: each one shows a small input with a password watch problem and the exact report it produces.

## Example 1

```
$ midox sample1.txt
midox: entry 1: fix (password watch)
```

Exit status: 1.

## Example 2

```
$ midox sample2.txt
midox: entry 2: warn (password watch)
```

Exit status: 1.

## Example 3

```
$ midox sample3.txt
midox: entry 3: ok (password watch)
```

Exit status: 0.

