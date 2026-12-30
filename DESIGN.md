# biget design notes

These design notes explain why biget keeps its locale map report sorted, small and free of runtime dependencies.

Goal: locale map for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Sorting order depends on locale, not on code point order, so this case is handled explicitly.
