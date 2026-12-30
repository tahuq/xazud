# botoj design notes

These design notes explain why botoj keeps its nbf diff report sorted, small and free of runtime dependencies.

Goal: nbf diff for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The payload is only encoded, not encrypted, unless it is a JWE, so this case is handled explicitly.
