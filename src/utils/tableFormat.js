export function renderHabitAsciiTable(habits) {
  if (!Array.isArray(habits) || habits.length === 0) {
    return 'No habits recorded.';
  }

  const lines = ['ID  | Habit                    | Cadence  | Streak | Best'];
  lines.push('----+--------------------------+----------+--------+-----');

  for (const h of habits) {
    const idCol = String(h.id).padEnd(3, ' ');
    const nameCol = String(h.name).slice(0, 24).padEnd(24, ' ');
    const cadenceCol = String(h.cadence || 'daily').padEnd(8, ' ');
    const currentCol = `${h.currentStreak ?? 0}d`.padEnd(6, ' ');
    const bestCol = `${h.longestStreak ?? 0}d`;
    lines.push(`${idCol} | ${nameCol} | ${cadenceCol} | ${currentCol} | ${bestCol}`);
  }

  return lines.join('\n');
}
