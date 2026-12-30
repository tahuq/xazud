# gotev examples

Worked examples for gotev: each one shows a small input with a toml trace problem and the exact report it produces.

## Example 1

```
$ gotev sample1.txt
gotev: variable 1: warn (toml trace)
```

Exit status: 1.

## Example 2

```
$ gotev sample2.txt
gotev: variable 2: fix (toml trace)
```

Exit status: 1.

## Example 3

```
$ gotev sample3.txt
gotev: variable 3: ok (toml trace)
```

Exit status: 0.

