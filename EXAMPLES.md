# reril examples

Worked examples for reril: each one shows a small input with a scheme audit problem and the exact report it produces.

## Example 1

```
$ reril sample1.txt
reril: URL 1: ok (scheme audit)
```

Exit status: 0.

## Example 2

```
$ reril sample2.txt
reril: URL 2: warn (scheme audit)
```

Exit status: 1.

## Example 3

```
$ reril sample3.txt
reril: URL 3: warn (scheme audit)
```

Exit status: 1.

