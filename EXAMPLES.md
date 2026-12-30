# betej examples

Worked examples for betej: each one shows a small input with a build lint problem and the exact report it produces.

## Example 1

```
$ betej sample1.txt
betej: version 1: fix (build lint)
```

Exit status: 1.

## Example 2

```
$ betej sample2.txt
betej: version 2: ok (build lint)
```

Exit status: 0.

## Example 3

```
$ betej sample3.txt
betej: version 3: warn (build lint)
```

Exit status: 1.

