# xirin examples

Worked examples for xirin: each one shows a small input with a return lint problem and the exact report it produces.

## Example 1

```
$ xirin sample1.txt
xirin: address 1: ok (return lint)
```

Exit status: 0.

## Example 2

```
$ xirin sample2.txt
xirin: address 2: warn (return lint)
```

Exit status: 1.

## Example 3

```
$ xirin sample3.txt
xirin: address 3: fix (return lint)
```

Exit status: 1.

