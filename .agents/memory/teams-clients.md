---
name: Teams corporate clients and safe testing
description: Live corporate client facts (VVIP FastTrack) and how to test org/team flows in dev without side effects
---
## VVIP FastTrack (corporate client, recorded 2026-11-30)
- Founder's live profile is `/u/otunbadejo`. The owner requires the founder's profile, URL, account, media, contact details and card links to be preserved during any Teams work.
- At assessment time, no KONEX card record was linked to the founder. Any physical card is probably programmed with the direct /u/ link. Confirm with the owner before touching cards.
- Billing must eventually cover NGN and GBP. PayPal cannot charge in NGN, so a Nigerian provider or manual invoicing is needed.

## Testing org flows in dev
- SendGrid is live in dev. Invite, resend, lead-submit, checkout and reset endpoints send real email.
- **Why:** the owner said not to touch email.
- **How to apply:** insert invitation rows directly in the dev database, avoid email-sending endpoints, use throwaway `audit-*@audit.test` users, and delete everything afterwards.
