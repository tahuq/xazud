# sifov design notes

These design notes explain why sifov keeps its iptc map report sorted, small and free of runtime dependencies.

Goal: iptc map for image metadata. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds, so this case is handled explicitly.
