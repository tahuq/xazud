# xokos examples

Worked examples for xokos: each one shows a small input with a unit lint problem and the exact report it produces.

## Example 1

```
$ xokos sample1.txt
xokos: quantity 1: ok (unit lint)
```

Exit status: 0.

## Example 2

```
$ xokos sample2.txt
xokos: quantity 2: warn (unit lint)
```

Exit status: 1.

## Example 3

```
$ xokos sample3.txt
xokos: quantity 3: fix (unit lint)
```

Exit status: 1.

