# vuteq examples

Worked examples for vuteq: each one shows a small input with a cidr lint problem and the exact report it produces.

## Example 1

```
$ vuteq sample1.txt
vuteq: record 1: fix (cidr lint)
```

Exit status: 1.

## Example 2

```
$ vuteq sample2.txt
vuteq: record 2: ok (cidr lint)
```

Exit status: 0.

## Example 3

```
$ vuteq sample3.txt
vuteq: record 3: fix (cidr lint)
```

Exit status: 1.

