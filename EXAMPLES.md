# zetam examples

Worked examples for zetam: each one shows a small input with a gamut score problem and the exact report it produces.

## Example 1

```
$ zetam sample1.txt
zetam: color 1: fix (gamut score)
```

Exit status: 1.

## Example 2

```
$ zetam sample2.txt
zetam: color 2: warn (gamut score)
```

Exit status: 1.

## Example 3

```
$ zetam sample3.txt
zetam: color 3: ok (gamut score)
```

Exit status: 0.

