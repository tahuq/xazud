# tosac examples

Worked examples for tosac: each one shows a small input with a excerpt audit problem and the exact report it produces.

## Example 1

```
$ tosac sample1.txt
tosac: file 1: ok (excerpt audit)
```

Exit status: 0.

## Example 2

```
$ tosac sample2.txt
tosac: file 2: fix (excerpt audit)
```

Exit status: 1.

## Example 3

```
$ tosac sample3.txt
tosac: file 3: warn (excerpt audit)
```

Exit status: 1.

