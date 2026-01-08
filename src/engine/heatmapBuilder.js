import { addDays, dateRange, getWeekdayName } from '../utils/dateUtils.js';

export function buildCalendarMatrix(habits, startDate, endDate) {
  const days = dateRange(startDate, endDate);
  const dailyCounts = new Map(days.map((key) => [key, 0]));

  for (const habit of habits) {
    if (habit.archived) continue;
    const uniqueDates = new Set(habit.checkins || []);
    for (const key of uniqueDates) {
      if (dailyCounts.has(key)) {
        dailyCounts.set(key, dailyCounts.get(key) + 1);
      }
    }
  }

  return days.map((date) => ({
    date,
    weekday: getWeekdayName(date),
    count: dailyCounts.get(date) || 0,
  }));
}

export function summarizeWeeklyTotals(habits, endDate, weeks = 4) {
  const result = [];
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const weekEnd = addDays(endDate, -(i * 7));
    const weekStart = addDays(weekEnd, -6);
    const matrix = buildCalendarMatrix(habits, weekStart, weekEnd);
    const totalCheckins = matrix.reduce((sum, entry) => sum + entry.count, 0);
    result.push({
      weekStart,
      weekEnd,
      totalCheckins,
    });
  }
  return result;
}

export function findBestWeekday(habits) {
  const tally = new Map();
  for (const habit of habits) {
    if (habit.archived) continue;
    for (const dateKey of habit.checkins || []) {
      const weekday = getWeekdayName(dateKey);
      if (!weekday) continue;
      tally.set(weekday, (tally.get(weekday) || 0) + 1);
    }
  }

  let bestDay = null;
  let bestCount = -1;
  for (const [day, count] of tally.entries()) {
    if (count > bestCount) {
      bestDay = day;
      bestCount = count;
    }
  }
  return bestDay ? { weekday: bestDay, count: bestCount } : null;
}
