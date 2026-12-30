# bomaz examples

Worked examples for bomaz: each one shows a small input with a text check problem and the exact report it produces.

## Example 1

```
$ bomaz sample1.txt
bomaz: identifier 1: ok (text check)
```

Exit status: 0.

## Example 2

```
$ bomaz sample2.txt
bomaz: identifier 2: fix (text check)
```

Exit status: 1.

## Example 3

```
$ bomaz sample3.txt
bomaz: identifier 3: warn (text check)
```

Exit status: 1.

