import { describe, expect, it } from 'vitest';

import { formatDateRange } from './formatDateRange.js';

describe('formatDateRange', () => {
  it('collapses identical start and end labels', () => {
    expect(formatDateRange({ start: 'Oct 2026', end: 'Oct 2026' })).toBe('Oct 2026');
  });

  it('renders a range when start and end differ', () => {
    expect(formatDateRange({ start: 'May 2025', end: 'Present' })).toBe('May 2025 – Present');
  });

  it('handles partial and missing ranges', () => {
    expect(formatDateRange({ start: 'Jun 2025' })).toBe('Jun 2025');
    expect(formatDateRange({ end: 'Present' })).toBe('Present');
    expect(formatDateRange(null)).toBeNull();
  });
});
