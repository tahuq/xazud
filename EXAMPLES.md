# rexib examples

Worked examples for rexib: each one shows a small input with a message diff problem and the exact report it produces.

## Example 1

```
$ rexib sample1.txt
rexib: address 1: ok (message diff)
```

Exit status: 0.

## Example 2

```
$ rexib sample2.txt
rexib: address 2: warn (message diff)
```

Exit status: 1.

## Example 3

```
$ rexib sample3.txt
rexib: address 3: fix (message diff)
```

Exit status: 1.

