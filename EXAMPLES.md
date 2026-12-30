# gihef examples

Worked examples for gihef: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ gihef sample1.txt
gihef: locale 1: ok (fallback chain)
```

Exit status: 0.

## Example 2

```
$ gihef sample2.txt
gihef: locale 2: warn (fallback chain)
```

Exit status: 1.

## Example 3

```
$ gihef sample3.txt
gihef: locale 3: fix (fallback chain)
```

Exit status: 1.

