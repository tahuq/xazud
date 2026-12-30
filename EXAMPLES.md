# qapex examples

Worked examples for qapex: each one shows a small input with a workdir watch problem and the exact report it produces.

## Example 1

```
$ qapex sample1.txt
qapex: instruction 1: warn (workdir watch)
```

Exit status: 1.

## Example 2

```
$ qapex sample2.txt
qapex: instruction 2: fix (workdir watch)
```

Exit status: 1.

## Example 3

```
$ qapex sample3.txt
qapex: instruction 3: ok (workdir watch)
```

Exit status: 0.

