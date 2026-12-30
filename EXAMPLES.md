# moxok examples

Worked examples for moxok: each one shows a small input with a page diff problem and the exact report it produces.

## Example 1

```
$ moxok sample1.txt
moxok: statement 1: warn (page diff)
```

Exit status: 1.

## Example 2

```
$ moxok sample2.txt
moxok: statement 2: ok (page diff)
```

Exit status: 0.

## Example 3

```
$ moxok sample3.txt
moxok: statement 3: fix (page diff)
```

Exit status: 1.

