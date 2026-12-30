# qewid examples

Worked examples for qewid: each one shows a small input with a timestamp audit problem and the exact report it produces.

## Example 1

```
$ qewid sample1.txt
qewid: timestamp 1: warn (timestamp audit)
```

Exit status: 1.

## Example 2

```
$ qewid sample2.txt
qewid: timestamp 2: warn (timestamp audit)
```

Exit status: 1.

## Example 3

```
$ qewid sample3.txt
qewid: timestamp 3: fix (timestamp audit)
```

Exit status: 1.

