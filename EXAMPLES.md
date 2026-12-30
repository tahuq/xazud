# fodak examples

Worked examples for fodak: each one shows a small input with a cname score problem and the exact report it produces.

## Example 1

```
$ fodak sample1.txt
fodak: record 1: warn (cname score)
```

Exit status: 1.

## Example 2

```
$ fodak sample2.txt
fodak: record 2: ok (cname score)
```

Exit status: 0.

## Example 3

```
$ fodak sample3.txt
fodak: record 3: fix (cname score)
```

Exit status: 1.

