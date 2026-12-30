# jeloc examples

Worked examples for jeloc: each one shows a small input with a ulid summary problem and the exact report it produces.

## Example 1

```
$ jeloc sample1.txt
jeloc: identifier 1: warn (ulid summary)
```

Exit status: 1.

## Example 2

```
$ jeloc sample2.txt
jeloc: identifier 2: ok (ulid summary)
```

Exit status: 0.

## Example 3

```
$ jeloc sample3.txt
jeloc: identifier 3: fix (ulid summary)
```

Exit status: 1.

