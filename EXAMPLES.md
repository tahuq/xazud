# jewub examples

Worked examples for jewub: each one shows a small input with a unused audit problem and the exact report it produces.

## Example 1

```
$ jewub sample1.txt
jewub: variable 1: fix (unused audit)
```

Exit status: 1.

## Example 2

```
$ jewub sample2.txt
jewub: variable 2: warn (unused audit)
```

Exit status: 1.

## Example 3

```
$ jewub sample3.txt
jewub: variable 3: ok (unused audit)
```

Exit status: 0.

