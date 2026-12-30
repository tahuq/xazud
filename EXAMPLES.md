# jafup examples

Worked examples for jafup: each one shows a small input with a datum count problem and the exact report it produces.

## Example 1

```
$ jafup sample1.txt
jafup: point 1: ok (datum count)
```

Exit status: 0.

## Example 2

```
$ jafup sample2.txt
jafup: point 2: warn (datum count)
```

Exit status: 1.

## Example 3

```
$ jafup sample3.txt
jafup: point 3: fix (datum count)
```

Exit status: 1.

