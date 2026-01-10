import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildDailyReminders, isScheduledForDate } from '../src/engine/reminderPlanner.js';

describe('reminderPlanner', () => {
  it('checks weekday and weekend cadence scheduling', () => {
    assert.equal(isScheduledForDate({ cadence: 'weekdays' }, '2026-01-10'), false);
    assert.equal(isScheduledForDate({ cadence: 'weekends' }, '2026-01-10'), true);
  });

  it('ranks incomplete scheduled habits by streak at risk', () => {
    const habits = [
      { id: 1, name: 'Stretch', cadence: 'daily', archived: false, checkins: ['2026-01-09'] },
      { id: 2, name: 'Algorithms', cadence: 'daily', archived: false, checkins: ['2026-01-07', '2026-01-08', '2026-01-09'] },
      { id: 3, name: 'Done today', cadence: 'daily', archived: false, checkins: ['2026-01-10'] },
    ];
    const reminders = buildDailyReminders(habits, '2026-01-10');
    assert.deepEqual(
      reminders.map((r) => ({ id: r.id, streakAtRisk: r.streakAtRisk })),
      [
        { id: 2, streakAtRisk: 3 },
        { id: 1, streakAtRisk: 1 },
      ],
    );
  });
});
