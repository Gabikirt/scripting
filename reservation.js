
const RESERVATIONS_KEY = 'musicRoomReservations';

const getReservations = () => {
  const stored = localStorage.getItem(RESERVATIONS_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveReservations = (reservations) => {
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
};

const findCell = (day, time) =>
  document.querySelector(`td[data-day="${day}"][data-time="${time}"]`);

const markCell = (day, time, isBooked, label = '') => {
  const cell = findCell(day, time);
  if (!cell) return;

  cell.classList.toggle('busy', isBooked);
  cell.classList.toggle('free', !isBooked);
  cell.textContent = isBooked ? (label || 'Booked') : 'Free';
};

const applyStoredReservationsToTable = () => {
  getReservations().forEach(({ day, time }) => markCell(day, time, true, 'Reserved'));
};

const renderReservationsList = () => {
  const list = document.getElementById('reservations-list');
  const reservations = getReservations();

  if (reservations.length === 0) {
    list.innerHTML = '<li>You have no active reservations yet.</li>';
    return;
  }

  list.innerHTML = reservations
    .map(({ id, fullName, day, time, notes }) => `
      <li data-id="${id}">
        <strong>${day} ${time}</strong> — ${fullName}
        ${notes ? `<em>(${notes})</em>` : ''}
        <button class="cancel-btn" data-id="${id}" type="button">Cancel</button>
      </li>
    `)
    .join('');
};

const cancelReservation = (id) => {
  const reservations = getReservations();
  const target = reservations.find((reservation) => reservation.id === id);
  if (!target) return;

  const remaining = reservations.filter((reservation) => reservation.id !== id);
  saveReservations(remaining);
  markCell(target.day, target.time, false);
  renderReservationsList();
  setStatus(`🗑️ Cancelled ${target.day} at ${target.time}.`, 'info');
};

const simulateServerDelay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const setStatus = (message, type = 'info') => {
  const status = document.getElementById('reservation-status');
  if (!status) return;
  status.textContent = message;
  status.className = `status-msg status-${type}`;
};

const handleReservationSubmit = async (event) => {
  event.preventDefault();
  const form = event.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  const {
    fullName: { value: fullName },
    studentId: { value: studentId },
    contact: { value: contact },
    daySelect: { value: day },
    timeSelect: { value: time },
    notes: { value: notes },
  } = form.elements;

  if (!fullName.trim() || !studentId.trim() || !contact.trim()) {
    setStatus('⚠️ Please fill in your name, student ID, and contact info.', 'error');
    return;
  }

  const alreadyBooked = getReservations().some((r) => r.day === day && r.time === time);
  if (alreadyBooked) {
    setStatus(`❌ ${day} at ${time} is already booked. Please pick another slot.`, 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';
  setStatus('⏳ Submitting your reservation...', 'info');

  try {
    await simulateServerDelay(800); 
    const newReservation = {
      id: `${Date.now()}`,
      fullName,
      studentId,
      contact,
      day,
      time,
      notes,
    };

    const updated = [...getReservations(), newReservation];
    saveReservations(updated);

    markCell(day, time, true, 'Booked');
    renderReservationsList();
    form.reset();

    const [firstName] = fullName.split(' '); 
    setStatus(`✅ Reserved! ${day} at ${time} — see you in the Music Room, ${firstName}!`, 'success');
  } catch (error) {
    console.error(error);
    setStatus('⚠️ Something went wrong, please try again.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Reserve';
  }
};


document.addEventListener('DOMContentLoaded', () => {
  applyStoredReservationsToTable();
  renderReservationsList();

  const form = document.getElementById('reservation-form');
  if (form) form.addEventListener('submit', handleReservationSubmit);

  const list = document.getElementById('reservations-list');
  if (list) {
    list.addEventListener('click', (event) => {
      const btn = event.target.closest('.cancel-btn');
      if (!btn) return;
      const { id } = btn.dataset;
      cancelReservation(id);
    });
  }
});
