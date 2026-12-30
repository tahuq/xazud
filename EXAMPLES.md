# gidid examples

Worked examples for gidid: each one shows a small input with a rotate audit problem and the exact report it produces.

## Example 1

```
$ gidid sample1.txt
gidid: line 1: fix (rotate audit)
```

Exit status: 1.

## Example 2

```
$ gidid sample2.txt
gidid: line 2: warn (rotate audit)
```

Exit status: 1.

## Example 3

```
$ gidid sample3.txt
gidid: line 3: ok (rotate audit)
```

Exit status: 0.

