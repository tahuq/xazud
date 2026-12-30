# fixiz examples

Worked examples for fixiz: each one shows a small input with a bom report problem and the exact report it produces.

## Example 1

```
$ fixiz sample1.txt
fixiz: row 1: ok (bom report)
```

Exit status: 0.

## Example 2

```
$ fixiz sample2.txt
fixiz: row 2: warn (bom report)
```

Exit status: 1.

## Example 3

```
$ fixiz sample3.txt
fixiz: row 3: warn (bom report)
```

Exit status: 1.

