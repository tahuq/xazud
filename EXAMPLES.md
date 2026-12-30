# bipas examples

Worked examples for bipas: each one shows a small input with a etag sort problem and the exact report it produces.

## Example 1

```
$ bipas sample1.txt
bipas: digest 1: fix (etag sort)
```

Exit status: 1.

## Example 2

```
$ bipas sample2.txt
bipas: digest 2: warn (etag sort)
```

Exit status: 1.

## Example 3

```
$ bipas sample3.txt
bipas: digest 3: ok (etag sort)
```

Exit status: 0.

