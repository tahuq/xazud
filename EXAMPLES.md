# sojov examples

Worked examples for sojov: each one shows a small input with a minor units problem and the exact report it produces.

## Example 1

```
$ sojov sample1.txt
sojov: amount 1: warn (minor units)
```

Exit status: 1.

## Example 2

```
$ sojov sample2.txt
sojov: amount 2: ok (minor units)
```

Exit status: 0.

## Example 3

```
$ sojov sample3.txt
sojov: amount 3: fix (minor units)
```

Exit status: 1.

