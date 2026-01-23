const form = document.getElementById('habit-form');
const nameInput = document.getElementById('habit-name');
const nameError = document.getElementById('habit-name-error');
const filterSelect = document.getElementById('filter-category');
const rowsBody = document.getElementById('habit-rows');
const statusEl = document.getElementById('live-status');

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function syncFieldValidity(input, errorEl, showError) {
  const valid = input.value.trim().length >= 2;
  const shouldFlag = !valid && showError;
  input.setAttribute('aria-invalid', String(shouldFlag));
  errorEl.hidden = !shouldFlag;

  const baseHint = 'habit-name-hint';
  input.setAttribute('aria-describedby', shouldFlag ? `${baseHint} ${errorEl.id}` : baseHint);
  return valid;
}

nameInput.setAttribute('aria-invalid', 'false');
nameInput.addEventListener('blur', () => syncFieldValidity(nameInput, nameError, true));
nameInput.addEventListener('input', () => {
  if (nameInput.getAttribute('aria-invalid') === 'true') {
    syncFieldValidity(nameInput, nameError, true);
  }
});

function renderHabits(habits) {
  rowsBody.replaceChildren();
  const today = getTodayKey();

  if (habits.length === 0) {
    const emptyRow = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 6;
    cell.textContent = 'No habits tracked yet. Add your first habit above.';
    emptyRow.appendChild(cell);
    rowsBody.appendChild(emptyRow);
    return;
  }

  for (const habit of habits) {
    const tr = document.createElement('tr');

    const titleCell = document.createElement('th');
    titleCell.scope = 'row';
    titleCell.textContent = habit.name;

    const categoryCell = document.createElement('td');
    categoryCell.textContent = habit.category;

    const cadenceCell = document.createElement('td');
    cadenceCell.textContent = habit.cadence;

    const currentCell = document.createElement('td');
    currentCell.textContent = `${habit.currentStreak}d`;

    const bestCell = document.createElement('td');
    bestCell.textContent = `${habit.longestStreak}d`;

    const actionCell = document.createElement('td');
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn-secondary';
    const doneToday = Array.isArray(habit.checkins) && habit.checkins.includes(today);
    toggleBtn.setAttribute('aria-pressed', String(doneToday));
    toggleBtn.textContent = doneToday ? 'Checked Today' : 'Mark Done';
    toggleBtn.addEventListener('click', async () => {
      await fetch(`/api/habits/${habit.id}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: today }),
      });
      statusEl.textContent = `${habit.name} check-in updated for ${today}.`;
      await loadHabits();
    });
    actionCell.appendChild(toggleBtn);

    tr.append(titleCell, categoryCell, cadenceCell, currentCell, bestCell, actionCell);
    rowsBody.appendChild(tr);
  }
}

async function loadHabits() {
  const category = filterSelect.value;
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`/api/habits${query}`);
  const payload = await res.json();
  renderHabits(payload.habits || []);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!syncFieldValidity(nameInput, nameError, true)) {
    nameInput.focus();
    return;
  }

  const formData = new FormData(form);
  const res = await fetch('/api/habits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: formData.get('name'),
      category: formData.get('category'),
      cadence: formData.get('cadence'),
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    statusEl.textContent = err.error || 'Could not create habit.';
    return;
  }

  form.reset();
  syncFieldValidity(nameInput, nameError, false);
  statusEl.textContent = 'Habit added to active schedule.';
  await loadHabits();
});

filterSelect.addEventListener('change', loadHabits);
loadHabits();
