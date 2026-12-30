# mumuv examples

Worked examples for mumuv: each one shows a small input with a ocsp guard problem and the exact report it produces.

## Example 1

```
$ mumuv sample1.txt
mumuv: path 1: ok (ocsp guard)
```

Exit status: 0.

## Example 2

```
$ mumuv sample2.txt
mumuv: path 2: ok (ocsp guard)
```

Exit status: 0.

## Example 3

```
$ mumuv sample3.txt
mumuv: path 3: warn (ocsp guard)
```

Exit status: 1.

