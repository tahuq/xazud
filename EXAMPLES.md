# lozaj examples

Worked examples for lozaj: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ lozaj sample1.txt
lozaj: locale 1: warn (fallback chain)
```

Exit status: 1.

## Example 2

```
$ lozaj sample2.txt
lozaj: locale 2: fix (fallback chain)
```

Exit status: 1.

## Example 3

```
$ lozaj sample3.txt
lozaj: locale 3: ok (fallback chain)
```

Exit status: 0.

