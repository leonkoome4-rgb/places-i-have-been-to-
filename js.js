class PlaceItem {
  constructor(location = '', landmarks = [], timeOfYear = '', notes = '') {
    this.location = location;
    this.landmarks = Array.isArray(landmarks) ? landmarks.slice() : [];
    this.timeOfYear = timeOfYear;
    this.notes = notes;
  }

  getDetails() {
    return {
      location: this.location,
      landmarks: this.landmarks.slice(),
      timeOfYear: this.timeOfYear,
      notes: this.notes
    };
  }
}

const places = [];

const toggleBtn = document.getElementById('toggle-add');
const addSection = document.getElementById('add-section');
const addForm = document.getElementById('add-form');
const placesList = document.getElementById('places-list');
const placeDetails = document.getElementById('place-details');

toggleBtn.addEventListener('click', () => {
  addSection.style.display = addSection.style.display === 'none' ? 'block' : 'none';
});

addForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const location = form.location.value.trim();
  const landmarks = form.landmarks.value.split(',').map(s => s.trim()).filter(Boolean);
  const timeOfYear = form.timeOfYear.value.trim();
  const notes = form.notes.value.trim();

  const p = new PlaceItem(location, landmarks, timeOfYear, notes);
  places.push(p);
  renderPlaces();
  form.reset();
  // Keep the form open so the user can add multiple places quickly
  form.location.focus();
  updateCount();
});

function renderPlaces() {
  placesList.innerHTML = '';
  places.forEach((p, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = p.location || `Place ${idx + 1}`;
    btn.addEventListener('click', () => showDetails(p));
    li.appendChild(btn);
    placesList.appendChild(li);
  });
}

function showDetails(p) {
  const d = p.getDetails();
  placeDetails.innerHTML = `
    <h3>${escapeHtml(d.location)}</h3>
    <p><strong>Landmarks:</strong> ${escapeHtml(d.landmarks.join(', ') || '—')}</p>
    <p><strong>Time of year:</strong> ${escapeHtml(d.timeOfYear || '—')}</p>
    <p><strong>Notes:</strong> ${escapeHtml(d.notes || '—')}</p>
  `;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// initial render
renderPlaces();
updateCount();

function updateCount() {
  const count = places.length;
  const el = document.getElementById('places-count');
  if (el) el.textContent = `${count} place${count === 1 ? '' : 's'}`;
}
