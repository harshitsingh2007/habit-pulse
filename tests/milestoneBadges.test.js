import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getEarnedBadges, getNextMilestone } from '../src/engine/milestoneBadges.js';

describe('milestoneBadges', () => {
  it('computes earned streak badges and upcoming target', () => {
    assert.deepEqual(getEarnedBadges(2), []);
    assert.deepEqual(getEarnedBadges(10), ['Starter Spark', 'Week Warrior']);
    assert.deepEqual(getNextMilestone(10), {
      badge: 'Fortnight Focus',
      threshold: 14,
      daysRemaining: 4,
    });
    assert.equal(getNextMilestone(35), null);
  });
});
