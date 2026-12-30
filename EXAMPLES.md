# turaz examples

Worked examples for turaz: each one shows a small input with a hmac watch problem and the exact report it produces.

## Example 1

```
$ turaz sample1.txt
turaz: digest 1: ok (hmac watch)
```

Exit status: 0.

## Example 2

```
$ turaz sample2.txt
turaz: digest 2: warn (hmac watch)
```

Exit status: 1.

## Example 3

```
$ turaz sample3.txt
turaz: digest 3: warn (hmac watch)
```

Exit status: 1.

