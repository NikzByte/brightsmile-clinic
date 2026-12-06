import { ALL_SLOTS, BOOKED_SLOTS } from '../data/mockData';

export function pad2(n) {
  return n < 10 ? `0${n}` : `${n}`;
}

export function isoKey(y, m, d) {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`;
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7; // Monday-first
  const gridStart = new Date(year, month, 1 - startOffset);
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    cells.push({
      y: d.getFullYear(),
      m: d.getMonth(),
      day: d.getDate(),
      inMonth: d.getMonth() === month,
    });
  }
  return cells;
}

export function formatIsoNice(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function slotMinutes(label) {
  const match = label.match(/(\d+):(\d+)\s*(AM|PM)/);
  let hh = parseInt(match[1], 10);
  const mm = parseInt(match[2], 10);
  if (match[3] === 'PM' && hh !== 12) hh += 12;
  if (match[3] === 'AM' && hh === 12) hh = 0;
  return hh * 60 + mm;
}

export function slotsNeeded(mins) {
  return Math.ceil(mins / 30);
}

export function slotFits(index, needed, bookedSlots = BOOKED_SLOTS) {
  for (let k = 0; k < needed; k++) {
    const idx = index + k;
    if (idx >= ALL_SLOTS.length) return false;
    if (bookedSlots.includes(ALL_SLOTS[idx])) return false;
    if (k > 0 && slotMinutes(ALL_SLOTS[idx]) - slotMinutes(ALL_SLOTS[idx - 1]) !== 30) {
      return false;
    }
  }
  return true;
}

export function getBookedSlotsForDate(dentist, isoDate, currentVisit = null) {
  const booked = new Set(BOOKED_SLOTS);

  if (isoDate) {
    const day = parseInt(isoDate.split('-')[2], 10) || 1;
    if (dentist === 'Dr. Santos' && day % 2 === 0) {
      booked.add('10:30 AM');
    } else if (dentist === 'Dr. Cruz' && day % 2 === 1) {
      booked.add('2:00 PM');
    }
  }

  if (
    currentVisit &&
    currentVisit.dentist === dentist &&
    currentVisit.date === formatIsoNice(isoDate) &&
    currentVisit.time
  ) {
    booked.delete(currentVisit.time);
  }

  return Array.from(booked);
}

export function downloadAppointmentIcs(nextVisit) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${nextVisit.title}`,
    `DESCRIPTION:With ${nextVisit.dentist}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\n');

  const blob = new Blob([ics], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'appointment.ics';
  a.click();
  URL.revokeObjectURL(url);
}
