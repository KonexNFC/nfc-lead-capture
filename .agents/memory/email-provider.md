---
name: Email provider
description: Which email service the app sends through and why; Resend connection quirks.
---
App email goes through Resend (Replit connector `resend`, from_email info@konexnfc.com). SendGrid was dropped.
**Why:** the SendGrid account was terminated in Nov 2026 (trial ended and invoices went unpaid), and the user can't reach SendGrid support. Every send got a 401.
**How to apply:** don't reintroduce SendGrid. If Resend returns 401 "Malformed access token", check the key prefix: on 2026-12-01 the Resend connection held a SendGrid key (`SG.`) instead of a Resend key (`re_`). The user must fix the key on the Integrations page, because a reconnect card isn't available for api_key connectors.
The user's other Resend project (konexesim alerts) shares the same Resend team. The free plan has daily and monthly quotas.
