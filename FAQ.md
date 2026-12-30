# bipar FAQ

Frequently asked questions about bipar, the TypeScript helper for boundary score on media types, with short direct answers.

**Does bipar modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one type at a time where the format allows, so memory stays roughly flat.

**Why only boundary score?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

