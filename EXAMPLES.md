# dogip examples

Worked examples for dogip: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ dogip sample1.txt
dogip: locale 1: ok (fallback chain)
```

Exit status: 0.

## Example 2

```
$ dogip sample2.txt
dogip: locale 2: fix (fallback chain)
```

Exit status: 1.

## Example 3

```
$ dogip sample3.txt
dogip: locale 3: warn (fallback chain)
```

Exit status: 1.

