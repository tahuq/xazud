# rowiq design notes

These design notes explain why rowiq keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Parameters like charset are part of the media type and change its meaning, so this case is handled explicitly.
