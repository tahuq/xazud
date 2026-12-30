# rucol examples

Worked examples for rucol: each one shows a small input with a reserved names problem and the exact report it produces.

## Example 1

```
$ rucol sample1.txt
rucol: path 1: warn (reserved names)
```

Exit status: 1.

## Example 2

```
$ rucol sample2.txt
rucol: path 2: ok (reserved names)
```

Exit status: 0.

## Example 3

```
$ rucol sample3.txt
rucol: path 3: fix (reserved names)
```

Exit status: 1.

