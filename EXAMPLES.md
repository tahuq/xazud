# pajaf examples

Worked examples for pajaf: each one shows a small input with a cmyk lint problem and the exact report it produces.

## Example 1

```
$ pajaf sample1.txt
pajaf: color 1: ok (cmyk lint)
```

Exit status: 0.

## Example 2

```
$ pajaf sample2.txt
pajaf: color 2: fix (cmyk lint)
```

Exit status: 1.

## Example 3

```
$ pajaf sample3.txt
pajaf: color 3: ok (cmyk lint)
```

Exit status: 0.

