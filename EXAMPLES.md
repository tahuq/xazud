# hugup examples

Worked examples for hugup: each one shows a small input with a row guard problem and the exact report it produces.

## Example 1

```
$ hugup sample1.txt
hugup: row 1: ok (row guard)
```

Exit status: 0.

## Example 2

```
$ hugup sample2.txt
hugup: row 2: ok (row guard)
```

Exit status: 0.

## Example 3

```
$ hugup sample3.txt
hugup: row 3: fix (row guard)
```

Exit status: 1.

