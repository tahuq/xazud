# vorir examples

Worked examples for vorir: each one shows a small input with a nonce sort problem and the exact report it produces.

## Example 1

```
$ vorir sample1.txt
vorir: digest 1: fix (nonce sort)
```

Exit status: 1.

## Example 2

```
$ vorir sample2.txt
vorir: digest 2: warn (nonce sort)
```

Exit status: 1.

## Example 3

```
$ vorir sample3.txt
vorir: digest 3: ok (nonce sort)
```

Exit status: 0.

