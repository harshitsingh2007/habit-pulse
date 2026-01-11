export const STREAK_MILESTONES = [
  { threshold: 3, badge: 'Starter Spark' },
  { threshold: 7, badge: 'Week Warrior' },
  { threshold: 14, badge: 'Fortnight Focus' },
  { threshold: 21, badge: 'Habit Builder' },
  { threshold: 30, badge: 'Monthly Master' },
];

export function getEarnedBadges(longestStreak) {
  const value = Number(longestStreak) || 0;
  return STREAK_MILESTONES.filter((m) => value >= m.threshold).map((m) => m.badge);
}

export function getNextMilestone(longestStreak) {
  const value = Number(longestStreak) || 0;
  const next = STREAK_MILESTONES.find((m) => value < m.threshold);
  if (!next) return null;
  return {
    badge: next.badge,
    threshold: next.threshold,
    daysRemaining: next.threshold - value,
  };
}
