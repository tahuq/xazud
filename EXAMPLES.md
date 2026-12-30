# bejuq examples

Worked examples for bejuq: each one shows a small input with a sha256 stats problem and the exact report it produces.

## Example 1

```
$ bejuq sample1.txt
bejuq: digest 1: warn (sha256 stats)
```

Exit status: 1.

## Example 2

```
$ bejuq sample2.txt
bejuq: digest 2: fix (sha256 stats)
```

Exit status: 1.

## Example 3

```
$ bejuq sample3.txt
bejuq: digest 3: ok (sha256 stats)
```

Exit status: 0.

