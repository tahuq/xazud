# gacub examples

Worked examples for gacub: each one shows a small input with a port audit problem and the exact report it produces.

## Example 1

```
$ gacub sample1.txt
gacub: variable 1: ok (port audit)
```

Exit status: 0.

## Example 2

```
$ gacub sample2.txt
gacub: variable 2: warn (port audit)
```

Exit status: 1.

## Example 3

```
$ gacub sample3.txt
gacub: variable 3: fix (port audit)
```

Exit status: 1.

