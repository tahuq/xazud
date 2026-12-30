# higov examples

Worked examples for higov: each one shows a small input with a sni diff problem and the exact report it produces.

## Example 1

```
$ higov sample1.txt
higov: certificate 1: ok (sni diff)
```

Exit status: 0.

## Example 2

```
$ higov sample2.txt
higov: certificate 2: fix (sni diff)
```

Exit status: 1.

## Example 3

```
$ higov sample3.txt
higov: certificate 3: warn (sni diff)
```

Exit status: 1.

