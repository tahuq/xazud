# vusod examples

Worked examples for vusod: each one shows a small input with a alg guard problem and the exact report it produces.

## Example 1

```
$ vusod sample1.txt
vusod: token 1: fix (alg guard)
```

Exit status: 1.

## Example 2

```
$ vusod sample2.txt
vusod: token 2: warn (alg guard)
```

Exit status: 1.

## Example 3

```
$ vusod sample3.txt
vusod: token 3: ok (alg guard)
```

Exit status: 0.

