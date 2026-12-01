---
name: Dependency remediation boundaries
description: Compatibility and scope constraints for security dependency updates.
---

Keep dependency remediation separate from a major Tailwind styling migration.

**Why:** The braces stack-exhaustion advisory had no patched release during the
security review; forcing Tailwind to a new major to remove its dependency chain
would broaden a dependency update into a site-wide styling change.

**How to apply:** Recheck upstream patches first. If a styling migration remains
necessary, scope it separately with visual regression verification rather than
hiding audit findings. Retain CommonJS compatibility when replacing UUID versions
used by storage libraries.

Zod is on v4, so read validation messages from `error.issues` (v4 has no `error.errors`). The
form resolver and drizzle-zod are on the zod-4-compatible majors.
`google-auth-library` was removed because the code never used it, and v11 needs Node 22
while the runtime is Node 20. Re-add it only with a Node upgrade or a pinned override.
**Why:** v10 pulled in a vulnerable rimraf/glob/minimatch/cross-spawn chain.
