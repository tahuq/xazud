# xonan examples

Worked examples for xonan: each one shows a small input with a dedup count problem and the exact report it produces.

## Example 1

```
$ xonan sample1.txt
xonan: line 1: fix (dedup count)
```

Exit status: 1.

## Example 2

```
$ xonan sample2.txt
xonan: line 2: warn (dedup count)
```

Exit status: 1.

## Example 3

```
$ xonan sample3.txt
xonan: line 3: ok (dedup count)
```

Exit status: 0.

