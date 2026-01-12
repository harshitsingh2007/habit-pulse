import { formatDigestSummary } from '../engine/weeklyDigest.js';

export function buildMarkdownReport(digest) {
  const lines = [
    `# HabitPulse Report (${digest.startDate} — ${digest.endDate})`,
    '',
    formatDigestSummary(digest),
    '',
    '| Habit | Weekly Completion | Target Met |',
    '| :--- | ---: | :---: |',
  ];

  for (const item of digest.items) {
    lines.push(`| ${item.name} | ${item.weeklyRate}% | ${item.metTarget ? 'Yes' : 'No'} |`);
  }

  return `${lines.join('\n')}\n`;
}
