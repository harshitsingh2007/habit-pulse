# HabitPulse API Reference

- `GET /api/health` — Returns service readiness status (`{ "status": "ok" }`).
- `GET /api/habits` — Lists active habits (`?archived=true`, `?category=`, `?date=YYYY-MM-DD`).
- `POST /api/habits` — Creates a habit with `name`, optional `category`, `cadence`, `targetPerWeek`.
- `POST /api/habits/:id/checkins` — Records check-in date and optional note.
- `PATCH /api/habits/:id/toggle` — Toggles completion state for `{ "date": "YYYY-MM-DD" }`.
- `PATCH /api/habits/:id/archive` — Archives or restores a habit.
- `GET /api/reports/summary` — Returns due reminders, 4-week totals, and 28-day matrix.
- `GET /api/export.csv` — Streams RFC-4180 CSV habit summary.
