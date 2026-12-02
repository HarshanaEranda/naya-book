import { MAX_AMOUNT_CENTS, centsToInput, formatAmount, formatLKR, toCents } from './money';

describe('formatAmount', () => {
  test.each([
    [0, '0.00'],
    [5, '0.05'],
    [50, '0.50'],
    [125050, '1,250.50'],
    [1500000, '15,000.00'],
    [123456789, '1,234,567.89'],
    [-5000, '-50.00'],
  ])('%i cents → "%s"', (cents, expected) => {
    expect(formatAmount(cents)).toBe(expected);
  });
});

describe('formatLKR', () => {
  it('adds the currency prefix', () => {
    expect(formatLKR(1245000)).toBe('Rs. 12,450.00');
  });
});

describe('toCents', () => {
  test.each([
    ['1250', 125000],
    ['1,250.50', 125050],
    ['0.5', 50],
    ['0.05', 5],
    ['850.', 85000],
    ['  42 ', 4200],
  ])('"%s" → %i cents', (input, expected) => {
    expect(toCents(input)).toBe(expected);
  });

  test.each(['', '   ', 'abc', '12.345', '-50', '1.2.3', '1e5'])('rejects "%s"', (input) => {
    expect(toCents(input)).toBeNull();
  });

  it('accepts the maximum amount and rejects anything above it', () => {
    expect(toCents('100000000.00')).toBe(MAX_AMOUNT_CENTS);
    expect(toCents('100000000.01')).toBeNull();
  });
});

describe('centsToInput', () => {
  test.each([
    [125000, '1250'],
    [125050, '1250.50'],
    [5, '0.05'],
  ])('%i cents → "%s"', (cents, expected) => {
    expect(centsToInput(cents)).toBe(expected);
  });

  it('round-trips with toCents', () => {
    for (const cents of [0, 5, 50, 125000, 125050]) {
      expect(toCents(centsToInput(cents))).toBe(cents);
    }
  });
});