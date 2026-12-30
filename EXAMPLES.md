# liwul examples

Worked examples for liwul: each one shows a small input with a unix lint problem and the exact report it produces.

## Example 1

```
$ liwul sample1.txt
liwul: timestamp 1: fix (unix lint)
```

Exit status: 1.

## Example 2

```
$ liwul sample2.txt
liwul: timestamp 2: warn (unix lint)
```

Exit status: 1.

## Example 3

```
$ liwul sample3.txt
liwul: timestamp 3: ok (unix lint)
```

Exit status: 0.

