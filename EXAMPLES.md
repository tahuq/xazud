# xulas examples

Worked examples for xulas: each one shows a small input with a default lint problem and the exact report it produces.

## Example 1

```
$ xulas sample1.txt
xulas: URL 1: ok (default lint)
```

Exit status: 0.

## Example 2

```
$ xulas sample2.txt
xulas: URL 2: fix (default lint)
```

Exit status: 1.

## Example 3

```
$ xulas sample3.txt
xulas: URL 3: warn (default lint)
```

Exit status: 1.

