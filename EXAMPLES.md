# ceguk examples

Worked examples for ceguk: each one shows a small input with a healthcheck watch problem and the exact report it produces.

## Example 1

```
$ ceguk sample1.txt
ceguk: instruction 1: ok (healthcheck watch)
```

Exit status: 0.

## Example 2

```
$ ceguk sample2.txt
ceguk: instruction 2: ok (healthcheck watch)
```

Exit status: 0.

## Example 3

```
$ ceguk sample3.txt
ceguk: instruction 3: warn (healthcheck watch)
```

Exit status: 1.

