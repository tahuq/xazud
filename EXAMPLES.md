# foqir examples

Worked examples for foqir: each one shows a small input with a idn guard problem and the exact report it produces.

## Example 1

```
$ foqir sample1.txt
foqir: URL 1: warn (idn guard)
```

Exit status: 1.

## Example 2

```
$ foqir sample2.txt
foqir: URL 2: warn (idn guard)
```

Exit status: 1.

## Example 3

```
$ foqir sample3.txt
foqir: URL 3: fix (idn guard)
```

Exit status: 1.

