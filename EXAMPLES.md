# pevuh examples

Worked examples for pevuh: each one shows a small input with a header audit problem and the exact report it produces.

## Example 1

```
$ pevuh sample1.txt
pevuh: row 1: warn (header audit)
```

Exit status: 1.

## Example 2

```
$ pevuh sample2.txt
pevuh: row 2: warn (header audit)
```

Exit status: 1.

## Example 3

```
$ pevuh sample3.txt
pevuh: row 3: fix (header audit)
```

Exit status: 1.

