# zuxuh examples

Worked examples for zuxuh: each one shows a small input with a dmarc scan problem and the exact report it produces.

## Example 1

```
$ zuxuh sample1.txt
zuxuh: record 1: ok (dmarc scan)
```

Exit status: 0.

## Example 2

```
$ zuxuh sample2.txt
zuxuh: record 2: warn (dmarc scan)
```

Exit status: 1.

## Example 3

```
$ zuxuh sample3.txt
zuxuh: record 3: warn (dmarc scan)
```

Exit status: 1.

