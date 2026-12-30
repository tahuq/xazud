# fexuw examples

Worked examples for fexuw: each one shows a small input with a alpn guard problem and the exact report it produces.

## Example 1

```
$ fexuw sample1.txt
fexuw: certificate 1: ok (alpn guard)
```

Exit status: 0.

## Example 2

```
$ fexuw sample2.txt
fexuw: certificate 2: fix (alpn guard)
```

Exit status: 1.

## Example 3

```
$ fexuw sample3.txt
fexuw: certificate 3: ok (alpn guard)
```

Exit status: 0.

