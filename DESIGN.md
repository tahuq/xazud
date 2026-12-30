# jagex design notes

These design notes explain why jagex keeps its interest summary report sorted, small and free of runtime dependencies.

Goal: interest summary for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- ISO 4217 codes change when currencies are redenominated, so this case is handled explicitly.
