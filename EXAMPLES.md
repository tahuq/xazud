# tunuq examples

Worked examples for tunuq: each one shows a small input with a issuer diff problem and the exact report it produces.

## Example 1

```
$ tunuq sample1.txt
tunuq: certificate 1: fix (issuer diff)
```

Exit status: 1.

## Example 2

```
$ tunuq sample2.txt
tunuq: certificate 2: fix (issuer diff)
```

Exit status: 1.

## Example 3

```
$ tunuq sample3.txt
tunuq: certificate 3: ok (issuer diff)
```

Exit status: 0.

