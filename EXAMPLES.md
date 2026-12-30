# qiwiw examples

Worked examples for qiwiw: each one shows a small input with a sha256 summary problem and the exact report it produces.

## Example 1

```
$ qiwiw sample1.txt
qiwiw: digest 1: ok (sha256 summary)
```

Exit status: 0.

## Example 2

```
$ qiwiw sample2.txt
qiwiw: digest 2: warn (sha256 summary)
```

Exit status: 1.

## Example 3

```
$ qiwiw sample3.txt
qiwiw: digest 3: warn (sha256 summary)
```

Exit status: 1.

