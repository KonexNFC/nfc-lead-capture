# KONEX: notes for Claude

The person building KONEX is not technical. Use simple, everyday language.
Product and code notes are in `replit.md` (the name is historical; Replit is no
longer used).

## Releasing changes (important)

Always follow the `release-changes` skill (`.claude/skills/release-changes/SKILL.md`):

- Work on the `staging` branch, never directly on `main`.
- Before any push, **ask whether the change goes to the test site
  (staging.konexnfc.com, branch `staging`) or the live site (konexnfc.com,
  branch `main`)**. Pushing a branch deploys it automatically.
- Live releases only ship what is already on the test site.
- Never commit secrets, force-push, or touch DNS, Dokploy, the server or the
  databases. Database schema changes need a developer.
