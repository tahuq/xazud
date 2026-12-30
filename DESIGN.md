# fahef design notes

These design notes explain why fahef keeps its fallback chain report sorted, small and free of runtime dependencies.

Goal: fallback chain for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Plural rules vary: some languages have six plural forms, so this case is handled explicitly.
