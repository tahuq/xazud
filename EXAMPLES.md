# qukuf examples

Worked examples for qukuf: each one shows a small input with a peer guard problem and the exact report it produces.

## Example 1

```
$ qukuf sample1.txt
qukuf: version 1: ok (peer guard)
```

Exit status: 0.

## Example 2

```
$ qukuf sample2.txt
qukuf: version 2: fix (peer guard)
```

Exit status: 1.

## Example 3

```
$ qukuf sample3.txt
qukuf: version 3: warn (peer guard)
```

Exit status: 1.

