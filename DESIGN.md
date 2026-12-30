# dopop design notes

These design notes explain why dopop keeps its srcset diff report sorted, small and free of runtime dependencies.

Goal: srcset diff for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Heading levels are often skipped, which hurts navigation for screen readers, so this case is handled explicitly.
