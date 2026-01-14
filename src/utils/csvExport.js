function escapeCsvField(value) {
  const text = String(value ?? '');
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildHabitsCsv(habits) {
  const headers = ['ID', 'Name', 'Category', 'Cadence', 'TargetPerWeek', 'TotalCheckins', 'Archived'];
  const rows = [headers.join(',')];

  for (const habit of habits) {
    rows.push(
      [
        habit.id,
        habit.name,
        habit.category || 'general',
        habit.cadence || 'daily',
        habit.targetPerWeek ?? 5,
        Array.isArray(habit.checkins) ? habit.checkins.length : 0,
        habit.archived ? 'yes' : 'no',
      ]
        .map(escapeCsvField)
        .join(','),
    );
  }

  return `${rows.join('\n')}\n`;
}
