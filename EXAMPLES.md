# bofuv examples

Worked examples for bofuv: each one shows a small input with a jitter guard problem and the exact report it produces.

## Example 1

```
$ bofuv sample1.txt
bofuv: expression 1: ok (jitter guard)
```

Exit status: 0.

## Example 2

```
$ bofuv sample2.txt
bofuv: expression 2: fix (jitter guard)
```

Exit status: 1.

## Example 3

```
$ bofuv sample3.txt
bofuv: expression 3: ok (jitter guard)
```

Exit status: 0.

