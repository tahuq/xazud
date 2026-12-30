# cufuk examples

Worked examples for cufuk: each one shows a small input with a entrypoint guard problem and the exact report it produces.

## Example 1

```
$ cufuk sample1.txt
cufuk: instruction 1: warn (entrypoint guard)
```

Exit status: 1.

## Example 2

```
$ cufuk sample2.txt
cufuk: instruction 2: fix (entrypoint guard)
```

Exit status: 1.

## Example 3

```
$ cufuk sample3.txt
cufuk: instruction 3: ok (entrypoint guard)
```

Exit status: 0.

