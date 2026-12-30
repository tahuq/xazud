# mecub examples

Worked examples for mecub: each one shows a small input with a slip lint problem and the exact report it produces.

## Example 1

```
$ mecub sample1.txt
mecub: entry 1: ok (slip lint)
```

Exit status: 0.

## Example 2

```
$ mecub sample2.txt
mecub: entry 2: warn (slip lint)
```

Exit status: 1.

## Example 3

```
$ mecub sample3.txt
mecub: entry 3: fix (slip lint)
```

Exit status: 1.

