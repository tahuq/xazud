# vobek examples

Worked examples for vobek: each one shows a small input with a auth guard problem and the exact report it produces.

## Example 1

```
$ vobek sample1.txt
vobek: request 1: warn (auth guard)
```

Exit status: 1.

## Example 2

```
$ vobek sample2.txt
vobek: request 2: ok (auth guard)
```

Exit status: 0.

## Example 3

```
$ vobek sample3.txt
vobek: request 3: warn (auth guard)
```

Exit status: 1.

