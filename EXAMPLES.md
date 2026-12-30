# hoduq examples

Worked examples for hoduq: each one shows a small input with a dnssec diff problem and the exact report it produces.

## Example 1

```
$ hoduq sample1.txt
hoduq: record 1: fix (dnssec diff)
```

Exit status: 1.

## Example 2

```
$ hoduq sample2.txt
hoduq: record 2: ok (dnssec diff)
```

Exit status: 0.

## Example 3

```
$ hoduq sample3.txt
hoduq: record 3: warn (dnssec diff)
```

Exit status: 1.

