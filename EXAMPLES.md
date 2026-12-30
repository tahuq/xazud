# caqis examples

Worked examples for caqis: each one shows a small input with a tar diff problem and the exact report it produces.

## Example 1

```
$ caqis sample1.txt
caqis: entry 1: fix (tar diff)
```

Exit status: 1.

## Example 2

```
$ caqis sample2.txt
caqis: entry 2: warn (tar diff)
```

Exit status: 1.

## Example 3

```
$ caqis sample3.txt
caqis: entry 3: ok (tar diff)
```

Exit status: 0.

