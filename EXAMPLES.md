# gifus examples

Worked examples for gifus: each one shows a small input with a chunk audit problem and the exact report it produces.

## Example 1

```
$ gifus sample1.txt
gifus: digest 1: ok (chunk audit)
```

Exit status: 0.

## Example 2

```
$ gifus sample2.txt
gifus: digest 2: fix (chunk audit)
```

Exit status: 1.

## Example 3

```
$ gifus sample3.txt
gifus: digest 3: warn (chunk audit)
```

Exit status: 1.

