# xiqad examples

Worked examples for xiqad: each one shows a small input with a datetime diff problem and the exact report it produces.

## Example 1

```
$ xiqad sample1.txt
xiqad: table 1: ok (datetime diff)
```

Exit status: 0.

## Example 2

```
$ xiqad sample2.txt
xiqad: table 2: fix (datetime diff)
```

Exit status: 1.

## Example 3

```
$ xiqad sample3.txt
xiqad: table 3: warn (datetime diff)
```

Exit status: 1.

