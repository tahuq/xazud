# sudev examples

Worked examples for sudev: each one shows a small input with a unix trace problem and the exact report it produces.

## Example 1

```
$ sudev sample1.txt
sudev: timestamp 1: fix (unix trace)
```

Exit status: 1.

## Example 2

```
$ sudev sample2.txt
sudev: timestamp 2: ok (unix trace)
```

Exit status: 0.

## Example 3

```
$ sudev sample3.txt
sudev: timestamp 3: warn (unix trace)
```

Exit status: 1.

