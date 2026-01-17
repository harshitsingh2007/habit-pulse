import { loadStore } from '../../storage/jsonStore.js';
import { buildHabitsCsv } from '../../utils/csvExport.js';
import { readJsonBody, sendJson } from '../router.js';

export async function handleApiRoute(req, res, url, service) {
  const { pathname, searchParams } = url;

  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'habit-pulse' });
    return true;
  }

  if (req.method === 'GET' && pathname === '/api/habits') {
    const includeArchived = searchParams.get('archived') === 'true';
    const category = searchParams.get('category') || '';
    const ref = searchParams.get('date') || undefined;
    const habits = await service.listHabits({ includeArchived, category, referenceDate: ref });
    sendJson(res, 200, { habits });
    return true;
  }

  if (req.method === 'POST' && pathname === '/api/habits') {
    const body = await readJsonBody(req);
    const created = await service.createHabit(body);
    sendJson(res, 201, created);
    return true;
  }

  const checkinMatch = pathname.match(/^\/api\/habits\/(\d+)\/checkins$/);
  if (req.method === 'POST' && checkinMatch) {
    const body = await readJsonBody(req);
    const updated = await service.logCheckin(checkinMatch[1], body);
    sendJson(res, 200, updated);
    return true;
  }

  const toggleMatch = pathname.match(/^\/api\/habits\/(\d+)\/toggle$/);
  if (req.method === 'PATCH' && toggleMatch) {
    const body = await readJsonBody(req);
    const updated = await service.toggleCheckin(toggleMatch[1], body.date);
    sendJson(res, 200, updated);
    return true;
  }

  const archiveMatch = pathname.match(/^\/api\/habits\/(\d+)\/archive$/);
  if (req.method === 'PATCH' && archiveMatch) {
    const body = await readJsonBody(req);
    const updated = await service.archiveHabit(archiveMatch[1], body.archived !== false);
    sendJson(res, 200, updated);
    return true;
  }

  if (req.method === 'GET' && pathname === '/api/reports/summary') {
    const ref = searchParams.get('date') || undefined;
    const summary = await service.getSummaryReport(ref);
    sendJson(res, 200, summary);
    return true;
  }

  if (req.method === 'GET' && pathname === '/api/export.csv') {
    const store = await loadStore(service.storePath);
    const csv = buildHabitsCsv(store.habits);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="habits-export.csv"',
    });
    res.end(csv);
    return true;
  }

  return false;
}
