# bupeb examples

Worked examples for bupeb: each one shows a small input with a healthcheck diff problem and the exact report it produces.

## Example 1

```
$ bupeb sample1.txt
bupeb: instruction 1: fix (healthcheck diff)
```

Exit status: 1.

## Example 2

```
$ bupeb sample2.txt
bupeb: instruction 2: ok (healthcheck diff)
```

Exit status: 0.

## Example 3

```
$ bupeb sample3.txt
bupeb: instruction 3: warn (healthcheck diff)
```

Exit status: 1.

