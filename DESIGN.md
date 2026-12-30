# bixup design notes

These design notes explain why bixup keeps its iss stats report sorted, small and free of runtime dependencies.

Goal: iss stats for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
