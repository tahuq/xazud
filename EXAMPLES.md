# kucic examples

Worked examples for kucic: each one shows a small input with a token diff problem and the exact report it produces.

## Example 1

```
$ kucic sample1.txt
kucic: digest 1: ok (token diff)
```

Exit status: 0.

## Example 2

```
$ kucic sample2.txt
kucic: digest 2: warn (token diff)
```

Exit status: 1.

## Example 3

```
$ kucic sample3.txt
kucic: digest 3: warn (token diff)
```

Exit status: 1.

