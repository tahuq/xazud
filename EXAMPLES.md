# nujir examples

Worked examples for nujir: each one shows a small input with a missed guard problem and the exact report it produces.

## Example 1

```
$ nujir sample1.txt
nujir: expression 1: warn (missed guard)
```

Exit status: 1.

## Example 2

```
$ nujir sample2.txt
nujir: expression 2: fix (missed guard)
```

Exit status: 1.

## Example 3

```
$ nujir sample3.txt
nujir: expression 3: fix (missed guard)
```

Exit status: 1.

