// Demo accounts created by the development seed. Their passwords are in the
// source code, so they must never be usable on the live site.
export const DEMO_ACCOUNT_EMAILS = ["demo@konex.app", "team1@konex.app", "team2@konex.app"];

export function isDemoAccountEmail(email: string | null | undefined): boolean {
  return !!email && DEMO_ACCOUNT_EMAILS.includes(email.trim().toLowerCase());
}
