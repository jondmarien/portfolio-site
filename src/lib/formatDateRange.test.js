import { describe, expect, it } from 'vitest';

import { formatDateRange } from './formatDateRange.js';

describe('formatDateRange', () => {
  it('renders a start and end month', () => {
    expect(formatDateRange({ start: 'May 2025', end: 'Present' })).toBe('May 2025 – Present');
  });

  it('collapses a single-month range to one label', () => {
    expect(formatDateRange({ start: 'Oct 2026', end: 'Oct 2026' })).toBe('Oct 2026');
  });

  it('renders an open-ended range as its start', () => {
    expect(formatDateRange({ start: 'Jun 2025' })).toBe('Jun 2025');
    expect(formatDateRange({ start: 'Jun 2025', end: null })).toBe('Jun 2025');
  });

  it('returns an empty string without a start', () => {
    expect(formatDateRange(null)).toBe('');
    expect(formatDateRange({})).toBe('');
  });
});
