import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildCalendarMatrix, findBestWeekday, summarizeWeeklyTotals } from '../src/engine/heatmapBuilder.js';

describe('heatmapBuilder', () => {
  const habits = [
    { id: 1, archived: false, checkins: ['2026-01-05', '2026-01-06', '2026-01-12'] },
    { id: 2, archived: false, checkins: ['2026-01-05', '2026-01-12'] },
    { id: 3, archived: true, checkins: ['2026-01-05'] },
  ];

  it('builds daily matrix ignoring archived habits', () => {
    const matrix = buildCalendarMatrix(habits, '2026-01-05', '2026-01-07');
    assert.deepEqual(matrix, [
      { date: '2026-01-05', weekday: 'Mon', count: 2 },
      { date: '2026-01-06', weekday: 'Tue', count: 1 },
      { date: '2026-01-07', weekday: 'Wed', count: 0 },
    ]);
  });

  it('summarizes trailing weekly totals and finds top weekday', () => {
    const weekly = summarizeWeeklyTotals(habits, '2026-01-18', 2);
    assert.equal(weekly.length, 2);
    assert.equal(weekly[0].totalCheckins, 3);
    assert.equal(weekly[1].totalCheckins, 2);

    const best = findBestWeekday(habits);
    assert.deepEqual(best, { weekday: 'Mon', count: 4 });
  });
});
