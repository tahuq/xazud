# dohez examples

Worked examples for dohez: each one shows a small input with a punycode stats problem and the exact report it produces.

## Example 1

```
$ dohez sample1.txt
dohez: URL 1: fix (punycode stats)
```

Exit status: 1.

## Example 2

```
$ dohez sample2.txt
dohez: URL 2: warn (punycode stats)
```

Exit status: 1.

## Example 3

```
$ dohez sample3.txt
dohez: URL 3: ok (punycode stats)
```

Exit status: 0.

