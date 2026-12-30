# gixer examples

Worked examples for gixer: each one shows a small input with a issuer score problem and the exact report it produces.

## Example 1

```
$ gixer sample1.txt
gixer: certificate 1: ok (issuer score)
```

Exit status: 0.

## Example 2

```
$ gixer sample2.txt
gixer: certificate 2: warn (issuer score)
```

Exit status: 1.

## Example 3

```
$ gixer sample3.txt
gixer: certificate 3: warn (issuer score)
```

Exit status: 1.

