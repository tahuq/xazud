# paman examples

Worked examples for paman: each one shows a small input with a link lint problem and the exact report it produces.

## Example 1

```
$ paman sample1.txt
paman: file 1: ok (link lint)
```

Exit status: 0.

## Example 2

```
$ paman sample2.txt
paman: file 2: warn (link lint)
```

Exit status: 1.

## Example 3

```
$ paman sample3.txt
paman: file 3: fix (link lint)
```

Exit status: 1.

