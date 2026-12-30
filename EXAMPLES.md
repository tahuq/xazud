# meduv examples

Worked examples for meduv: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ meduv sample1.txt
meduv: locale 1: warn (fallback chain)
```

Exit status: 1.

## Example 2

```
$ meduv sample2.txt
meduv: locale 2: ok (fallback chain)
```

Exit status: 0.

## Example 3

```
$ meduv sample3.txt
meduv: locale 3: fix (fallback chain)
```

Exit status: 1.

