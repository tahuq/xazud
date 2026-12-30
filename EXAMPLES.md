# jukas examples

Worked examples for jukas: each one shows a small input with a trailing lint problem and the exact report it produces.

## Example 1

```
$ jukas sample1.txt
jukas: URL 1: ok (trailing lint)
```

Exit status: 0.

## Example 2

```
$ jukas sample2.txt
jukas: URL 2: warn (trailing lint)
```

Exit status: 1.

## Example 3

```
$ jukas sample3.txt
jukas: URL 3: fix (trailing lint)
```

Exit status: 1.

