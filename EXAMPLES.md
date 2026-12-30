# fupuz examples

Worked examples for fupuz: each one shows a small input with a token lint problem and the exact report it produces.

## Example 1

```
$ fupuz sample1.txt
fupuz: digest 1: ok (token lint)
```

Exit status: 0.

## Example 2

```
$ fupuz sample2.txt
fupuz: digest 2: fix (token lint)
```

Exit status: 1.

## Example 3

```
$ fupuz sample3.txt
fupuz: digest 3: ok (token lint)
```

Exit status: 0.

