# gavov examples

Worked examples for gavov: each one shows a small input with a auth fix problem and the exact report it produces.

## Example 1

```
$ gavov sample1.txt
gavov: request 1: ok (auth fix)
```

Exit status: 0.

## Example 2

```
$ gavov sample2.txt
gavov: request 2: warn (auth fix)
```

Exit status: 1.

## Example 3

```
$ gavov sample3.txt
gavov: request 3: fix (auth fix)
```

Exit status: 1.

