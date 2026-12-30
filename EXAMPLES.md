# japob examples

Worked examples for japob: each one shows a small input with a jsonl audit problem and the exact report it produces.

## Example 1

```
$ japob sample1.txt
japob: line 1: ok (jsonl audit)
```

Exit status: 0.

## Example 2

```
$ japob sample2.txt
japob: line 2: warn (jsonl audit)
```

Exit status: 1.

## Example 3

```
$ japob sample3.txt
japob: line 3: fix (jsonl audit)
```

Exit status: 1.

