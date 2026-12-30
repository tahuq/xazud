# toqer examples

Worked examples for toqer: each one shows a small input with a utm fix problem and the exact report it produces.

## Example 1

```
$ toqer sample1.txt
toqer: point 1: ok (utm fix)
```

Exit status: 0.

## Example 2

```
$ toqer sample2.txt
toqer: point 2: warn (utm fix)
```

Exit status: 1.

## Example 3

```
$ toqer sample3.txt
toqer: point 3: fix (utm fix)
```

Exit status: 1.

