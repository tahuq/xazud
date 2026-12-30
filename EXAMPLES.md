# wilap examples

Worked examples for wilap: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ wilap sample1.txt
wilap: locale 1: ok (fallback chain)
```

Exit status: 0.

## Example 2

```
$ wilap sample2.txt
wilap: locale 2: fix (fallback chain)
```

Exit status: 1.

## Example 3

```
$ wilap sample3.txt
wilap: locale 3: ok (fallback chain)
```

Exit status: 0.

