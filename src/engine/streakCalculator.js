import { addDays, dateRange } from '../utils/dateUtils.js';

export function computeCurrentStreak(completedDates, referenceDate) {
  const dateSet = new Set(completedDates);
  if (dateSet.size === 0) return 0;

  let cursor = referenceDate;
  if (!dateSet.has(cursor)) {
    const yesterday = addDays(referenceDate, -1);
    if (!dateSet.has(yesterday)) {
      return 0;
    }
    cursor = yesterday;
  }

  let streak = 0;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function computeLongestStreak(completedDates) {
  if (!Array.isArray(completedDates) || completedDates.length === 0) {
    return 0;
  }
  const sorted = [...new Set(completedDates)].sort();
  let best = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i += 1) {
    if (addDays(sorted[i - 1], 1) === sorted[i]) {
      current += 1;
      if (current > best) best = current;
    } else {
      current = 1;
    }
  }

  return best;
}

export function computeCompletionRate(completedDates, startDate, endDate) {
  const windowDates = dateRange(startDate, endDate);
  if (windowDates.length === 0) return 0;

  const dateSet = new Set(completedDates);
  let hits = 0;
  for (const key of windowDates) {
    if (dateSet.has(key)) hits += 1;
  }
  return Math.round((hits / windowDates.length) * 100);
}
