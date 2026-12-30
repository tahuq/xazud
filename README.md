# xunen

Use xunen when you want prefix lint on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Prefix lint checks for UUIDs and IDs (typescript, single file, no dependencies)


## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Example run

```
[OK] xunen identifier=1 UUID version 7 is time-ordered, version 4 is random
[WARN] xunen identifier=2 some systems store UUIDs with braces or without hyphens
[OK] xunen identifier=3 byte order of UUIDs differs in some Microsoft formats
[WARN] xunen identifier=4 uppercase and lowercase hex forms denote the same UUID
```
