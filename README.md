# HabitPulse

Zero-dependency daily habit tracking CLI, HTTP API server, and accessible web dashboard built with modern ESM Node.js.

## Features

- **Streak Engine**: Computes current streaks (including yesterday grace checks), longest historical streaks, completion percentages, and weekly heatmap summaries.
- **CLI & Web UI**: Manage habits from the terminal (`habit-pulse add`, `check`, `list`, `stats`, `export`) or browser dashboard (`http://localhost:4100`).
- **CSV Export**: Download sanitized CSV activity reports via `/api/export.csv` or CLI stdout.
- **Automated Verification**: Tested end-to-end with Node's native `node --test` runner.

## Quick Start

```bash
npm run check   # Verify JS syntax
npm test        # Run all unit, HTTP API, and CLI tests
npm start       # Launch local server on port 4100
```
