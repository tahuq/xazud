# rocut examples

Worked examples for rocut: each one shows a small input with a field watch problem and the exact report it produces.

## Example 1

```
$ rocut sample1.txt
rocut: line 1: ok (field watch)
```

Exit status: 0.

## Example 2

```
$ rocut sample2.txt
rocut: line 2: fix (field watch)
```

Exit status: 1.

## Example 3

```
$ rocut sample3.txt
rocut: line 3: warn (field watch)
```

Exit status: 1.

