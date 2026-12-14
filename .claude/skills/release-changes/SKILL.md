---
name: release-changes
description: How changes to KONEX get saved and put online. Use it BEFORE starting any change to the app (to be on the right branch) and WHENEVER the person wants to save, commit, push, publish, deploy, "make it live", "put it on the site", update the test site or the live site, or undo a release. Always asks whether the change goes to the test site (staging) or the live site (production) before anything is pushed.
---

# Releasing KONEX changes

The person you are working with builds KONEX but is **not technical**. Explain
everything in plain, everyday words. Never assume they know what git, a branch,
a deploy or a database is. Never ask them to run commands themselves unless
there is no other way, and then give one copy-paste command at a time.

## How KONEX is hosted (don't change any of this)

| Site | Address | GitHub branch | What happens on push |
|---|---|---|---|
| **Test site** (staging) | https://staging.konexnfc.com | `staging` | Rebuilds and goes live on the test site in about 3-5 minutes |
| **Live site** (production) | https://konexnfc.com | `main` | Rebuilds and goes live **for real customers** in about 3-5 minutes |

- Repo: `KonexNFC/nfc-lead-capture`. Hosting: a private server running Dokploy
  (panel at http://77.216.171.44:3000). Each site has its own database.
- Pushing to a branch **is** the deploy. There is no separate publish button.
- Uploaded images live on Cloudinary. Replit is no longer used: never make
  changes in Replit or push to the `subrepl-*` branch.
- The test site uses a copy of real customer data, live PayPal and real email.
  Never place test orders or send test emails to real customers from it.

## Before starting any change

1. Make sure you are on the `staging` branch and up to date:
   `git checkout staging && git pull origin staging`.
   If there are uncommitted changes from earlier, ask before discarding anything.
2. All work happens on `staging`. Never commit straight to `main`.

## When a change is ready: ALWAYS ask first

After making a change, and before any `git push`:

1. Check it builds: `npm run build`. If it fails, fix it before going further.
   Do not push anything that does not build.
2. Tell the person in one or two plain sentences what changed
   (what they'll see, not file names).
3. **Ask, every time, with these two choices:**
   - **Test site** (staging.konexnfc.com): "Only you see it. Safe to try things."
     Recommend this one.
   - **Live site** (konexnfc.com): "Real customers see it straight away."

   Do not push until they have picked one. If they don't answer clearly,
   choose the test site.

### If they choose the test site

1. Commit on `staging` with a short, plain commit message, and push:
   `git push origin staging`.
2. Tell them: "It will be on https://staging.konexnfc.com in about 5 minutes.
   Have a look and tell me if it's right."
3. Optionally wait ~5 minutes and check
   `curl -s -o /dev/null -w "%{http_code}" https://staging.konexnfc.com/health`
   returns `200` before saying it's ready.

### If they choose the live site

1. The change must already be on the test site and they must have looked at it.
   If it isn't, say so plainly and offer to put it on the test site first.
   Only skip this if they insist, after you've explained the risk.
2. Confirm once more in plain words: "This will update konexnfc.com for all
   your customers now. Go ahead?" Only continue on a clear yes.
3. Release exactly what is on the test site, nothing more:
   ```
   git fetch origin
   git checkout main && git pull origin main
   git merge --ff-only origin/staging
   git push origin main
   git checkout staging
   ```
   If `--ff-only` fails, stop. It means `main` has changes that `staging`
   doesn't. Explain that a developer needs to look at it; don't force anything.
4. After ~5 minutes check `https://konexnfc.com/health` returns `200`, open the
   home page, and tell them it's live.

## Never do these

- Never `git push --force`, never rewrite history, never delete branches.
- Never commit `.env` files, passwords, API keys or any secret. Secrets live
  only in the Dokploy panel (each app's **Environment** tab). If a change needs
  a new secret, tell the person which name to add and where, and let them paste
  the value themselves. Never ask them to paste a secret into the chat.
- Never change DNS, domains, Dokploy settings, the server, or the databases
  directly. These are set up and working; if something there seems needed,
  stop and tell the person to get their developer/DevOps person.
- Never point the test site at the live database or the other way round.

## Database changes need a developer

The databases are **not** updated automatically when the code changes. If a
change edits `shared/schema.ts` (adds, removes or renames a table or column),
or needs any data changed in bulk:

- Make the code change on `staging` only, and say clearly:
  "This change also needs the database updated, which I can't do safely here.
  Please ask your developer to apply it to the test site and then the live site."
- **Do not release it to the live site** until the developer confirms the live
  database has been updated, or the live site may break.

(Tables that the app creates itself at startup with `CREATE TABLE IF NOT EXISTS`,
like `quote_requests`, are the one exception: new tables added that way are
created automatically.)

## If the live site breaks after a release

1. Don't panic, and don't make more changes on `main`.
2. Undo the last release by reverting it on `staging`, then releasing again:
   ```
   git checkout staging && git pull origin staging
   git revert --no-edit <commit-of-the-bad-change>
   git push origin staging
   ```
   Check the test site, then release to live as above.
3. Tell the person what happened in plain words, and suggest they ask their
   developer to look if it's not clearly fixed.

## Talking to the person

- Short sentences, no jargon. Say "test site" and "live site", not
  "staging environment" / "production".
- Always say which site a change is on, and give the link.
- When something fails, say what it means for them ("the change isn't online
  yet, the live site is unaffected") before any detail.
