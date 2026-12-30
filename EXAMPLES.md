# cesig examples

Worked examples for cesig: each one shows a small input with a reserved names problem and the exact report it produces.

## Example 1

```
$ cesig sample1.txt
cesig: path 1: warn (reserved names)
```

Exit status: 1.

## Example 2

```
$ cesig sample2.txt
cesig: path 2: ok (reserved names)
```

Exit status: 0.

## Example 3

```
$ cesig sample3.txt
cesig: path 3: fix (reserved names)
```

Exit status: 1.

