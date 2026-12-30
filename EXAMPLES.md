# tojik examples

Worked examples for tojik: each one shows a small input with a serial audit problem and the exact report it produces.

## Example 1

```
$ tojik sample1.txt
tojik: certificate 1: ok (serial audit)
```

Exit status: 0.

## Example 2

```
$ tojik sample2.txt
tojik: certificate 2: ok (serial audit)
```

Exit status: 0.

## Example 3

```
$ tojik sample3.txt
tojik: certificate 3: warn (serial audit)
```

Exit status: 1.

