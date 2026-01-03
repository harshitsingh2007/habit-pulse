export const HABIT_CATEGORIES = [
  { id: 'coding', label: 'Coding', recommendedWeeklyTarget: 5 },
  { id: 'learning', label: 'Learning', recommendedWeeklyTarget: 5 },
  { id: 'health', label: 'Health', recommendedWeeklyTarget: 6 },
  { id: 'general', label: 'General', recommendedWeeklyTarget: 4 },
];

export function isKnownCategory(categoryId) {
  const normalized = String(categoryId || '').trim().toLowerCase();
  return HABIT_CATEGORIES.some((cat) => cat.id === normalized);
}
