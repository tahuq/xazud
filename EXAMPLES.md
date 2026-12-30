# tiseq examples

Worked examples for tiseq: each one shows a small input with a epoch guard problem and the exact report it produces.

## Example 1

```
$ tiseq sample1.txt
tiseq: timestamp 1: fix (epoch guard)
```

Exit status: 1.

## Example 2

```
$ tiseq sample2.txt
tiseq: timestamp 2: ok (epoch guard)
```

Exit status: 0.

## Example 3

```
$ tiseq sample3.txt
tiseq: timestamp 3: ok (epoch guard)
```

Exit status: 0.

