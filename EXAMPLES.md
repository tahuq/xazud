# lisul examples

Worked examples for lisul: each one shows a small input with a colorblind fix problem and the exact report it produces.

## Example 1

```
$ lisul sample1.txt
lisul: color 1: fix (colorblind fix)
```

Exit status: 1.

## Example 2

```
$ lisul sample2.txt
lisul: color 2: warn (colorblind fix)
```

Exit status: 1.

## Example 3

```
$ lisul sample3.txt
lisul: color 3: ok (colorblind fix)
```

Exit status: 0.

