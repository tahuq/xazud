# benaw examples

Worked examples for benaw: each one shows a small input with a price diff problem and the exact report it produces.

## Example 1

```
$ benaw sample1.txt
benaw: amount 1: warn (price diff)
```

Exit status: 1.

## Example 2

```
$ benaw sample2.txt
benaw: amount 2: ok (price diff)
```

Exit status: 0.

## Example 3

```
$ benaw sample3.txt
benaw: amount 3: fix (price diff)
```

Exit status: 1.

