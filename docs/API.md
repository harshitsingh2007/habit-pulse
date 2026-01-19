# HabitPulse API Reference

- \GET /api/health\ — Returns service readiness status.
- \GET /api/habits\ — Lists active habits (\?archived=true\, \?category=\).
- \POST /api/habits\ — Creates a habit.
- \POST /api/habits/:id/checkins\ — Records check-in date.
- \PATCH /api/habits/:id/toggle\ — Toggles completion state.
