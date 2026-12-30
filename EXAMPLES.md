# vesoq examples

Worked examples for vesoq: each one shows a small input with a slug trace problem and the exact report it produces.

## Example 1

```
$ vesoq sample1.txt
vesoq: string 1: ok (slug trace)
```

Exit status: 0.

## Example 2

```
$ vesoq sample2.txt
vesoq: string 2: fix (slug trace)
```

Exit status: 1.

## Example 3

```
$ vesoq sample3.txt
vesoq: string 3: warn (slug trace)
```

Exit status: 1.

