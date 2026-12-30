# voqoz examples

Worked examples for voqoz: each one shows a small input with a ragged diff problem and the exact report it produces.

## Example 1

```
$ voqoz sample1.txt
voqoz: row 1: warn (ragged diff)
```

Exit status: 1.

## Example 2

```
$ voqoz sample2.txt
voqoz: row 2: fix (ragged diff)
```

Exit status: 1.

## Example 3

```
$ voqoz sample3.txt
voqoz: row 3: fix (ragged diff)
```

Exit status: 1.

