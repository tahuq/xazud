# pipop examples

Worked examples for pipop: each one shows a small input with a timestamp scan problem and the exact report it produces.

## Example 1

```
$ pipop sample1.txt
pipop: timestamp 1: ok (timestamp scan)
```

Exit status: 0.

## Example 2

```
$ pipop sample2.txt
pipop: timestamp 2: fix (timestamp scan)
```

Exit status: 1.

## Example 3

```
$ pipop sample3.txt
pipop: timestamp 3: fix (timestamp scan)
```

Exit status: 1.

