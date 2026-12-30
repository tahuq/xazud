# pugis examples

Worked examples for pugis: each one shows a small input with a expiry scan problem and the exact report it produces.

## Example 1

```
$ pugis sample1.txt
pugis: certificate 1: ok (expiry scan)
```

Exit status: 0.

## Example 2

```
$ pugis sample2.txt
pugis: certificate 2: warn (expiry scan)
```

Exit status: 1.

## Example 3

```
$ pugis sample3.txt
pugis: certificate 3: warn (expiry scan)
```

Exit status: 1.

