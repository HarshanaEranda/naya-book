import {
    daysBetween,
    formatDate,
    formatTime,
    isSameDay,
    startOfDay,
    startOfMonth,
    startOfWeek,
} from './date';

// A fixed moment: Saturday 21 Nov 2026, 8:15 PM (local time).
// Tests must never depend on "today", or they would pass today and fail tomorrow.
// In JavaScript, months start at 0: 10 = November.
const SATURDAY = new Date(2026, 10, 21, 20, 15).getTime();

describe('startOfDay', () => {
  it('returns midnight of the same day', () => {
    expect(startOfDay(SATURDAY)).toBe(new Date(2026, 10, 21).getTime());
  });
});

describe('startOfWeek', () => {
  it('returns Monday for a Saturday', () => {
    expect(startOfWeek(SATURDAY)).toBe(new Date(2026, 10, 16).getTime());
  });

  it('returns the previous Monday for a Sunday', () => {
    const sunday = new Date(2026, 10, 22, 9, 0).getTime();
    expect(startOfWeek(sunday)).toBe(new Date(2026, 10, 16).getTime());
  });

  it('returns the same day for a Monday', () => {
    const monday = new Date(2026, 10, 16, 18, 0).getTime();
    expect(startOfWeek(monday)).toBe(new Date(2026, 10, 16).getTime());
  });
});

describe('startOfMonth', () => {
  it('returns the 1st at midnight', () => {
    expect(startOfMonth(SATURDAY)).toBe(new Date(2026, 10, 1).getTime());
  });
});

describe('daysBetween', () => {
  it('counts calendar days, not 24-hour periods', () => {
    const lastBackup = new Date(2026, 10, 13, 23, 59).getTime();
    expect(daysBetween(lastBackup, SATURDAY)).toBe(8);
  });

  it('is 0 on the same day', () => {
    expect(daysBetween(SATURDAY, SATURDAY)).toBe(0);
  });

  it('is 1 across midnight, even if only minutes apart', () => {
    const lateNight = new Date(2026, 10, 20, 23, 59).getTime();
    const earlyMorning = new Date(2026, 10, 21, 0, 1).getTime();
    expect(daysBetween(lateNight, earlyMorning)).toBe(1);
  });
});

describe('isSameDay', () => {
  it('is true for two times on the same date', () => {
    expect(isSameDay(SATURDAY, new Date(2026, 10, 21, 1, 0).getTime())).toBe(true);
  });

  it('is false for different dates', () => {
    expect(isSameDay(SATURDAY, new Date(2026, 10, 22, 1, 0).getTime())).toBe(false);
  });
});

describe('formatDate', () => {
  it('formats as day, short month, year', () => {
    expect(formatDate(SATURDAY)).toBe('21 Nov 2026');
  });
});

describe('formatTime', () => {
  test.each([
    [new Date(2026, 10, 21, 20, 15), '8:15 PM'],
    [new Date(2026, 0, 1, 0, 5), '12:05 AM'],
    [new Date(2026, 0, 1, 12, 0), '12:00 PM'],
    [new Date(2026, 0, 1, 9, 7), '9:07 AM'],
  ])('%s → "%s"', (date, expected) => {
    expect(formatTime(date.getTime())).toBe(expected);
  });
});