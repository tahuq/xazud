# kaxuj examples

Worked examples for kaxuj: each one shows a small input with a expiry guard problem and the exact report it produces.

## Example 1

```
$ kaxuj sample1.txt
kaxuj: certificate 1: fix (expiry guard)
```

Exit status: 1.

## Example 2

```
$ kaxuj sample2.txt
kaxuj: certificate 2: fix (expiry guard)
```

Exit status: 1.

## Example 3

```
$ kaxuj sample3.txt
kaxuj: certificate 3: warn (expiry guard)
```

Exit status: 1.

