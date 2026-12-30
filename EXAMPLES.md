# wubec examples

Worked examples for wubec: each one shows a small input with a text check problem and the exact report it produces.

## Example 1

```
$ wubec sample1.txt
wubec: line 1: warn (text check)
```

Exit status: 1.

## Example 2

```
$ wubec sample2.txt
wubec: line 2: ok (text check)
```

Exit status: 0.

## Example 3

```
$ wubec sample3.txt
wubec: line 3: fix (text check)
```

Exit status: 1.

