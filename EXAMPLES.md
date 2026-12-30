# satuf examples

Worked examples for satuf: each one shows a small input with a dkim sort problem and the exact report it produces.

## Example 1

```
$ satuf sample1.txt
satuf: address 1: warn (dkim sort)
```

Exit status: 1.

## Example 2

```
$ satuf sample2.txt
satuf: address 2: ok (dkim sort)
```

Exit status: 0.

## Example 3

```
$ satuf sample3.txt
satuf: address 3: fix (dkim sort)
```

Exit status: 1.

