# poqew examples

Worked examples for poqew: each one shows a small input with a return guard problem and the exact report it produces.

## Example 1

```
$ poqew sample1.txt
poqew: address 1: ok (return guard)
```

Exit status: 0.

## Example 2

```
$ poqew sample2.txt
poqew: address 2: fix (return guard)
```

Exit status: 1.

## Example 3

```
$ poqew sample3.txt
poqew: address 3: fix (return guard)
```

Exit status: 1.

