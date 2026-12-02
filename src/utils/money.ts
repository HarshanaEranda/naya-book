/**
 * All money in the app is stored as whole cents (integers).
 * Rs. 1,250.50 is stored as 125050.
 * Never convert amounts to decimal numbers: they are not exact.
 */

/** Largest amount for one entry: Rs. 100,000,000.00 */
export const MAX_AMOUNT_CENTS = 10_000_000_000;

/**
 * Parse what the user typed ("1,250.50") into cents (125050).
 * Returns null if the text is not a valid amount.
 */
export function toCents(input: string): number | null {
  const clean = input.replace(/,/g, '').trim();
  if (!/^\d+(\.\d{0,2})?$/.test(clean)) return null;

  const [rupeesPart = '0', decimalPart = ''] = clean.split('.');
  const cents = parseInt(rupeesPart, 10) * 100 + parseInt(decimalPart.padEnd(2, '0'), 10);

  if (!Number.isSafeInteger(cents) || cents > MAX_AMOUNT_CENTS) return null;
  return cents;
}

/** 125050 → "1,250.50"   |   -5000 → "-50.00" */
export function formatAmount(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);

  const rupees = Math.floor(abs / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const decimals = (abs % 100).toString().padStart(2, '0');

  return `${sign}${rupees}.${decimals}`;
}

/** 125050 → "Rs. 1,250.50" */
export function formatLKR(cents: number): string {
  return `Rs. ${formatAmount(cents)}`;
}

/** 125000 → "1250", 125050 → "1250.50" (puts a saved amount back into an input field) */
export function centsToInput(cents: number): string {
  const rupees = Math.floor(cents / 100);
  const rest = cents % 100;
  return rest === 0 ? `${rupees}` : `${rupees}.${rest.toString().padStart(2, '0')}`;
}