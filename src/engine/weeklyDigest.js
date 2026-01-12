import { addDays } from '../utils/dateUtils.js';
import { computeCompletionRate } from './streakCalculator.js';

export function buildWeeklyDigest(habits, endDate) {
  const startDate = addDays(endDate, -6);
  const active = habits.filter((h) => !h.archived);

  const items = active.map((habit) => ({
    id: habit.id,
    name: habit.name,
    weeklyRate: computeCompletionRate(habit.checkins || [], startDate, endDate),
    metTarget:
      (habit.checkins || []).filter((d) => d >= startDate && d <= endDate).length >=
      (habit.targetPerWeek || 5),
  }));

  const targetsMetCount = items.filter((item) => item.metTarget).length;
  return {
    startDate,
    endDate,
    activeCount: active.length,
    targetsMetCount,
    items,
  };
}

export function formatDigestSummary(digest) {
  return `Weekly Digest (${digest.startDate} to ${digest.endDate}): ${digest.targetsMetCount}/${digest.activeCount} targets achieved.`;
}
