import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCompletionRate,
  computeCurrentStreak,
  computeLongestStreak,
} from '../src/engine/streakCalculator.js';

describe('streakCalculator', () => {
  it('counts current streak anchored on today or yesterday', () => {
    const logs = ['2026-01-08', '2026-01-09', '2026-01-10'];
    assert.equal(computeCurrentStreak(logs, '2026-01-10'), 3);
    assert.equal(computeCurrentStreak(logs, '2026-01-11'), 3);
    assert.equal(computeCurrentStreak(logs, '2026-01-12'), 0);
  });

  it('computes longest streak across non-contiguous gaps and duplicates', () => {
    const logs = ['2026-01-01', '2026-01-02', '2026-01-02', '2026-01-05', '2026-01-06', '2026-01-07', '2026-01-08'];
    assert.equal(computeLongestStreak(logs), 4);
    assert.equal(computeLongestStreak([]), 0);
  });

  it('calculates rounded completion rate over date range', () => {
    const logs = ['2026-01-01', '2026-01-03', '2026-01-05'];
    assert.equal(computeCompletionRate(logs, '2026-01-01', '2026-01-05'), 60);
  });
});
