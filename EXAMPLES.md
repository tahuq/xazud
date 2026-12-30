# jided examples

Worked examples for jided: each one shows a small input with a crc lint problem and the exact report it produces.

## Example 1

```
$ jided sample1.txt
jided: digest 1: warn (crc lint)
```

Exit status: 1.

## Example 2

```
$ jided sample2.txt
jided: digest 2: fix (crc lint)
```

Exit status: 1.

## Example 3

```
$ jided sample3.txt
jided: digest 3: warn (crc lint)
```

Exit status: 1.

