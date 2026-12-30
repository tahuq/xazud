# mujat examples

Worked examples for mujat: each one shows a small input with a minor units problem and the exact report it produces.

## Example 1

```
$ mujat sample1.txt
mujat: amount 1: warn (minor units)
```

Exit status: 1.

## Example 2

```
$ mujat sample2.txt
mujat: amount 2: fix (minor units)
```

Exit status: 1.

## Example 3

```
$ mujat sample3.txt
mujat: amount 3: ok (minor units)
```

Exit status: 0.

