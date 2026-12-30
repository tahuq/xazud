# jubod examples

Worked examples for jubod: each one shows a small input with a pin lint problem and the exact report it produces.

## Example 1

```
$ jubod sample1.txt
jubod: instruction 1: ok (pin lint)
```

Exit status: 0.

## Example 2

```
$ jubod sample2.txt
jubod: instruction 2: warn (pin lint)
```

Exit status: 1.

## Example 3

```
$ jubod sample3.txt
jubod: instruction 3: fix (pin lint)
```

Exit status: 1.

