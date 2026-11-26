---
name: SEO injection & link previews
description: How public-page head tags reach crawlers, and the Express 5 path gotcha in the catch-all.
---
Public-page SEO is defined once (shared page list) and injected server-side into index.html between seo:start/seo:end markers, in both the dev (vite) and prod (static) catch-alls.

- Inside `app.use("/{*path}", ...)` on Express 5, `req.path` is always "/" — use `req.originalUrl` (normalised) to pick the page. Every route silently got homepage tags before this was caught.
- Prod static must use `express.static(..., { index: false })` or "/" bypasses injection.
- Share images for previews are JPG 1200×630 (WebP is unreliable on some preview services).

**Why:** link previews and canonical tags are only visible to crawlers that don't run JS.
**How to apply:** when adding a public page, add it to the shared page list; verify with curl, not screenshots.
