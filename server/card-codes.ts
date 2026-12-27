import crypto from "crypto";

/**
 * Card codes look like `KONEX-B-00042` (older cards) or `KONEX-B-00042-7KQ4XM`.
 *
 * The number keeps cards easy to sort and find. The random ending stops people
 * guessing the code of a card that hasn't been activated yet, so every new card
 * made in bulk gets one. Older codes are already on real cards and stay valid.
 */

// No 0/O, 1/I/L: these codes get typed in by hand.
const SUFFIX_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const SUFFIX_LENGTH = 6;

export const CARD_CODE_PATTERN = /^KONEX-[BPEC]-\d{1,6}(-[A-Z0-9]{6})?$/;

export function randomCardSuffix(): string {
  let out = "";
  for (let i = 0; i < SUFFIX_LENGTH; i++) out += SUFFIX_ALPHABET[crypto.randomInt(SUFFIX_ALPHABET.length)];
  return out;
}

export function buildCardCode(tierPrefix: string, number: number): string {
  return `KONEX-${tierPrefix}-${String(number).padStart(5, "0")}-${randomCardSuffix()}`;
}

/** The number part of a card code, or 0 if it has none. */
export function cardCodeNumber(cardCode: string): number {
  const match = cardCode.match(/^KONEX-(?:[A-Z]-)?(\d+)(?:-[A-Z0-9]+)?$/i);
  return match ? parseInt(match[1], 10) : 0;
}
