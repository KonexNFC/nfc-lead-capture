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

## Security decisions (2026-12-01)
- Demo accounts (@konex.app) are blocked at login and session load in production, not deleted. Seeding runs only outside production. The admin password is no longer forced at startup.
- Organisation admins can only attach cards already activated by one of their members. Only KONEX site admins can allocate unowned stock or change an organisation's plan. Invitations must be accepted by the invited email.
- **Why:** these close a cross-tenant card takeover and public-credential access without changing production data.
- **How to apply:** keep these rules when building ownership transfer or card-routing features.

## Card assignment = routing (2026-12-01)
- Assigning a card to someone, whether by an org admin or a site admin, also sets the card's owner and points it at that person's profile. The change is recorded in the assignment history. A person without a profile is refused with 409 rather than left with a card that goes nowhere.
- Unassigning inside an organisation only clears the org assignment, so the card keeps working. A site-admin unassign resets the card fully.
- Only site admins can transfer an organisation's ownership. The previous owner becomes an admin.
- **Why:** the user wanted the VVIP founder as the real owner and wanted assignment to change where taps go.
