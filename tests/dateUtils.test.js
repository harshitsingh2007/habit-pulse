import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, dateRange, formatUtcDateKey, getWeekdayName, isValidDateKey } from '../src/utils/dateUtils.js';

describe('dateUtils', () => {
  it('validates ISO date keys strictly including leap days', () => {
    assert.equal(isValidDateKey('2026-01-15'), true);
    assert.equal(isValidDateKey('2026-02-29'), false);
    assert.equal(isValidDateKey('2024-02-29'), true);
    assert.equal(isValidDateKey('2026/01/15'), false);
  });

  it('adds days cleanly across month boundaries', () => {
    assert.equal(addDays('2026-01-31', 1), '2026-02-01');
    assert.equal(addDays('2026-02-01', -1), '2026-01-31');
  });

  it('generates inclusive date ranges and weekday names', () => {
    assert.deepEqual(dateRange('2026-01-01', '2026-01-03'), [
      '2026-01-01',
      '2026-01-02',
      '2026-01-03',
    ]);
    assert.equal(getWeekdayName('2026-01-01'), 'Thu');
    assert.match(formatUtcDateKey(new Date(Date.UTC(2026, 0, 5))), /^2026-01-05$/);
  });
});
