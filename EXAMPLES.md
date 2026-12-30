# fovis examples

Worked examples for fovis: each one shows a small input with a dmarc count problem and the exact report it produces.

## Example 1

```
$ fovis sample1.txt
fovis: record 1: warn (dmarc count)
```

Exit status: 1.

## Example 2

```
$ fovis sample2.txt
fovis: record 2: warn (dmarc count)
```

Exit status: 1.

## Example 3

```
$ fovis sample3.txt
fovis: record 3: ok (dmarc count)
```

Exit status: 0.

