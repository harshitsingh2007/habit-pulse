import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSlug, validateCheckinPayload, validateHabitPayload } from '../src/utils/validators.js';

describe('validators', () => {
  it('normalizes habit payload defaults and trims name/category', () => {
    const res = validateHabitPayload({ name: '  Morning Reading  ', category: ' Learning ' });
    assert.equal(res.valid, true);
    assert.deepEqual(res.data, {
      name: 'Morning Reading',
      cadence: 'daily',
      targetPerWeek: 5,
      category: 'learning',
    });
  });

  it('rejects invalid habit names, cadences, and out-of-range weekly targets', () => {
    const res = validateHabitPayload({ name: 'A', cadence: 'monthly', targetPerWeek: 9 });
    assert.equal(res.valid, false);
    assert.equal(res.errors.length, 3);
  });

  it('validates check-in dates and trims notes', () => {
    const ok = validateCheckinPayload({ date: '2026-01-12', note: '  30 mins algorithms  ' });
    assert.equal(ok.valid, true);
    assert.equal(ok.data.note, '30 mins algorithms');

    assert.equal(validateCheckinPayload({ date: '2026-02-30' }).valid, false);
    assert.equal(normalizeSlug('Deep Work Session!'), 'deep-work-session');
  });
});
