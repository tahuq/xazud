# fogeq examples

Worked examples for fogeq: each one shows a small input with a version watch problem and the exact report it produces.

## Example 1

```
$ fogeq sample1.txt
fogeq: version 1: warn (version watch)
```

Exit status: 1.

## Example 2

```
$ fogeq sample2.txt
fogeq: version 2: ok (version watch)
```

Exit status: 0.

## Example 3

```
$ fogeq sample3.txt
fogeq: version 3: warn (version watch)
```

Exit status: 1.

