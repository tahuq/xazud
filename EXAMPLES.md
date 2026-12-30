# siguj examples

Worked examples for siguj: each one shows a small input with a escape guard problem and the exact report it produces.

## Example 1

```
$ siguj sample1.txt
siguj: row 1: warn (escape guard)
```

Exit status: 1.

## Example 2

```
$ siguj sample2.txt
siguj: row 2: fix (escape guard)
```

Exit status: 1.

## Example 3

```
$ siguj sample3.txt
siguj: row 3: fix (escape guard)
```

Exit status: 1.

