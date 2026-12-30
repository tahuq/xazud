# zebak examples

Worked examples for zebak: each one shows a small input with a null guard problem and the exact report it produces.

## Example 1

```
$ zebak sample1.txt
zebak: row 1: warn (null guard)
```

Exit status: 1.

## Example 2

```
$ zebak sample2.txt
zebak: row 2: warn (null guard)
```

Exit status: 1.

## Example 3

```
$ zebak sample3.txt
zebak: row 3: ok (null guard)
```

Exit status: 0.

