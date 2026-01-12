import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildWeeklyDigest, formatDigestSummary } from '../src/engine/weeklyDigest.js';
import { buildMarkdownReport } from '../src/utils/markdownReport.js';

describe('weeklyDigest and markdownReport', () => {
  it('computes 7-day goal attainment and renders Markdown table', () => {
    const habits = [
      {
        id: 1,
        name: 'DSA Practice',
        targetPerWeek: 3,
        archived: false,
        checkins: ['2026-01-12', '2026-01-13', '2026-01-15', '2026-01-18'],
      },
      {
        id: 2,
        name: 'Reading',
        targetPerWeek: 5,
        archived: false,
        checkins: ['2026-01-14'],
      },
    ];

    const digest = buildWeeklyDigest(habits, '2026-01-18');
    assert.equal(digest.activeCount, 2);
    assert.equal(digest.targetsMetCount, 1);
    assert.match(formatDigestSummary(digest), /1\/2 targets achieved/);

    const md = buildMarkdownReport(digest);
    assert.match(md, /\| DSA Practice \| 57% \| Yes \|/);
  });
});
