# HabitPulse API Reference

- `GET /api/health` â€” Returns service readiness status (`{ "status": "ok" }`).
- `GET /api/habits` â€” Lists active habits (`?archived=true`, `?category=`, `?date=YYYY-MM-DD`).
- `POST /api/habits` â€” Creates a habit with `name`, optional `category`, `cadence`, `targetPerWeek`.
- `POST /api/habits/:id/checkins` â€” Records check-in date and optional note.
- `PATCH /api/habits/:id/toggle` â€” Toggles completion state for `{ "date": "YYYY-MM-DD" }`.
- `PATCH /api/habits/:id/archive` â€” Archives or restores a habit.
- `GET /api/reports/summary` â€” Returns due reminders, 4-week totals, and 28-day matrix.
- `GET /api/export.csv` â€” Streams RFC-4180 CSV habit summary.

All error responses return { "error": string } with an appropriate 4xx/5xx status code.
