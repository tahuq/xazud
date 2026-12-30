# saqaj design notes

These design notes explain why saqaj keeps its sub score report sorted, small and free of runtime dependencies.

Goal: sub score for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Clock skew between issuer and verifier needs a small leeway, so this case is handled explicitly.
