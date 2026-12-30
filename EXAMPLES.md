# lidih examples

Worked examples for lidih: each one shows a small input with a crc32 lint problem and the exact report it produces.

## Example 1

```
$ lidih sample1.txt
lidih: digest 1: fix (crc32 lint)
```

Exit status: 1.

## Example 2

```
$ lidih sample2.txt
lidih: digest 2: warn (crc32 lint)
```

Exit status: 1.

## Example 3

```
$ lidih sample3.txt
lidih: digest 3: warn (crc32 lint)
```

Exit status: 1.

