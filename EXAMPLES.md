# mukut examples

Worked examples for mukut: each one shows a small input with a field guard problem and the exact report it produces.

## Example 1

```
$ mukut sample1.txt
mukut: line 1: warn (field guard)
```

Exit status: 1.

## Example 2

```
$ mukut sample2.txt
mukut: line 2: ok (field guard)
```

Exit status: 0.

## Example 3

```
$ mukut sample3.txt
mukut: line 3: warn (field guard)
```

Exit status: 1.

