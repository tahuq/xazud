# kihap design notes

These design notes explain why kihap keeps its duration diff report sorted, small and free of runtime dependencies.

Covers duration diff for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The abbreviation m can mean metre or minute depending on context, so this case is handled explicitly.
