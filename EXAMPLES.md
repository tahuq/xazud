# tebov examples

Worked examples for tebov: each one shows a small input with a nil stats problem and the exact report it produces.

## Example 1

```
$ tebov sample1.txt
tebov: identifier 1: fix (nil stats)
```

Exit status: 1.

## Example 2

```
$ tebov sample2.txt
tebov: identifier 2: ok (nil stats)
```

Exit status: 0.

## Example 3

```
$ tebov sample3.txt
tebov: identifier 3: warn (nil stats)
```

Exit status: 1.

