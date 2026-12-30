# pelad examples

Worked examples for pelad: each one shows a small input with a missed lint problem and the exact report it produces.

## Example 1

```
$ pelad sample1.txt
pelad: expression 1: ok (missed lint)
```

Exit status: 0.

## Example 2

```
$ pelad sample2.txt
pelad: expression 2: ok (missed lint)
```

Exit status: 0.

## Example 3

```
$ pelad sample3.txt
pelad: expression 3: warn (missed lint)
```

Exit status: 1.

