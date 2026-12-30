# gecag examples

Worked examples for gecag: each one shows a small input with a compat fix problem and the exact report it produces.

## Example 1

```
$ gecag sample1.txt
gecag: version 1: fix (compat fix)
```

Exit status: 1.

## Example 2

```
$ gecag sample2.txt
gecag: version 2: warn (compat fix)
```

Exit status: 1.

## Example 3

```
$ gecag sample3.txt
gecag: version 3: ok (compat fix)
```

Exit status: 0.

