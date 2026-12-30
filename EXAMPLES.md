# ponij examples

Worked examples for ponij: each one shows a small input with a dkim diff problem and the exact report it produces.

## Example 1

```
$ ponij sample1.txt
ponij: address 1: fix (dkim diff)
```

Exit status: 1.

## Example 2

```
$ ponij sample2.txt
ponij: address 2: fix (dkim diff)
```

Exit status: 1.

## Example 3

```
$ ponij sample3.txt
ponij: address 3: warn (dkim diff)
```

Exit status: 1.

