# jezun

jezun validates XML documents for c14n score and reports problems in a stable, sortable format.

C14n score checks for XML documents (typescript, single file, no dependencies)


## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Example run

```
[WARN] jezun element=1 an XML declaration's encoding must match the actual bytes
[FIXABLE] jezun element=2 external entities can read local files if the parser resolve
[WARN] jezun element=3 attribute order is not significant, so canonical form needs 
[FIXABLE] jezun element=4 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] jezun element=5 namespace prefixes are arbitrary; only the URI identifies th
```
