# doses examples

Worked examples for doses: each one shows a small input with a hue audit problem and the exact report it produces.

## Example 1

```
$ doses sample1.txt
doses: color 1: ok (hue audit)
```

Exit status: 0.

## Example 2

```
$ doses sample2.txt
doses: color 2: warn (hue audit)
```

Exit status: 1.

## Example 3

```
$ doses sample3.txt
doses: color 3: fix (hue audit)
```

Exit status: 1.

