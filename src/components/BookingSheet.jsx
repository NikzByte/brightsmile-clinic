import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Star,
  X,
} from 'lucide-react';
import {
  ALL_SLOTS,
  CAT_COLORS,
  DENTISTS,
  MONTH_NAMES,
  PREP_NOTES,
  SERVICES,
  WEEKDAY_LABELS,
} from '../data/mockData';
import {
  formatIsoNice,
  getBookedSlotsForDate,
  isoKey,
  monthGrid,
  slotFits,
  slotMinutes,
  slotsNeeded,
} from '../utils/calendar';
import { DentistCard } from './DentistCard';
import { ToothIcon } from './ToothIcon';

function Step1({ booking, pickerOpen, onTogglePicker, onSelectDentist, onSelectService }) {
  const dentist = DENTISTS.find((d) => d.name === booking.dentist) || DENTISTS[0];
  const eligible = SERVICES.filter((s) => s.dentist === dentist.name);

  return (
    <>
      <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--navy)' }}>
        Dentist
      </h3>
      <div className="mb-5">
        <DentistCard
          dentist={dentist}
          action={
            <button
              type="button"
              onClick={onTogglePicker}
              aria-expanded={pickerOpen}
              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 pill shrink-0 transition-colors"
              style={{
                background: pickerOpen ? 'var(--accent)' : 'var(--accent-soft)',
                color: pickerOpen ? 'white' : 'var(--accent)',
              }}
            >
              Change
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${pickerOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>
          }
        />

        {pickerOpen && (
          <div
            className="space-y-2 mt-2"
            style={{ animation: 'fadein 0.2s ease forwards' }}
          >
            {DENTISTS.map((d) => {
              const isSelected = booking.dentist === d.name;
              return (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => onSelectDentist(d.name)}
                  className="w-full text-left p-2.5 card border flex items-center gap-3 transition-colors"
                  style={
                    isSelected
                      ? {
                        borderColor: 'var(--accent)',
                        background: 'var(--accent-soft)',
                      }
                      : { borderColor: 'var(--line)' }
                  }
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${d.color}1A` }}
                  >
                    <ToothIcon size={18} color={d.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold truncate"
                      style={{ color: 'var(--navy)' }}
                    >
                      {d.name}
                    </p>
                    <p className="text-xs truncate" style={{ color: 'var(--gray)' }}>
                      {d.specialty} • {d.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 pill bg-white/80"
                      style={{ color: 'var(--navy)' }}
                    >
                      <Star className="w-3 h-3" style={{ color: '#FF9500' }} />
                      {d.rating}
                    </span>
                    {isSelected && (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white"
                        style={{ background: 'var(--accent)' }}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium" style={{ color: 'var(--navy)' }}>
          Service
        </p>
        <p className="text-xs" style={{ color: 'var(--gray)' }}>
          Eligible for {dentist.specialty}
        </p>
      </div>
      <div className="space-y-2 mb-2">
        {eligible.map((s) => {
          const isSelected = booking.service === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectService(s.id)}
              className="w-full text-left p-3 card border hairline flex items-center justify-between"
              style={
                isSelected
                  ? { borderColor: 'var(--accent)', background: 'var(--accent-soft)' }
                  : undefined
              }
            >
              <div>
                <p
                  className="text-sm font-medium flex items-center gap-1.5"
                  style={{ color: 'var(--navy)' }}
                >
                  {s.urgent && (
                    <AlertTriangle
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: '#FF9500' }}
                    />
                  )}
                  {s.name}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
                  {s.mins} mins
                </p>
              </div>
              <span
                className="text-xs px-2 py-1 pill shrink-0"
                style={{
                  background: `${CAT_COLORS[s.cat]}20`,
                  color: CAT_COLORS[s.cat],
                }}
              >
                {s.cat}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Step2({
  booking,
  calendar,
  currentVisit = null,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
  onSelectTime,
}) {
  const [timeMenuOpen, setTimeMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const svc = SERVICES.find((s) => s.id === booking.service);
  const needed = slotsNeeded(svc.mins);
  const { year, month } = calendar;
  const cells = monthGrid(year, month);
  const todayKey = isoKey(2026, 9, 19); // demo "today"

  const bookedForDate = getBookedSlotsForDate(
    booking.dentist,
    booking.date,
    currentVisit
  );
  const allSlotEntries = ALL_SLOTS.map((time, idx) => {
    const isBooked = bookedForDate.includes(time);
    const fits = slotFits(idx, needed, bookedForDate);
    return {
      time,
      isBooked,
      isAvailable: fits,
      statusLabel: isBooked ? 'Booked' : !fits ? 'Unavailable' : null,
    };
  });
  const morningSlots = allSlotEntries.filter((s) => slotMinutes(s.time) < 12 * 60);
  const afternoonSlots = allSlotEntries.filter((s) => slotMinutes(s.time) >= 12 * 60);

  useEffect(() => {
    setTimeMenuOpen(false);
  }, [booking.date, year, month]);

  useEffect(() => {
    if (!timeMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setTimeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [timeMenuOpen]);

  return (
    <div className="pb-4">
      <div className="card border hairline py-2.5 px-3 mb-3.5">
        <div className="flex items-center justify-between mb-2 px-1">
          <p className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
            {MONTH_NAMES[month]} {year}
          </p>
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Previous month"
              onClick={onPrevMonth}
              className="w-7 h-7 flex items-center justify-center pill hairline border"
            >
              <ChevronLeft className="w-4 h-4" style={{ color: 'var(--navy)' }} />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={onNextMonth}
              className="w-7 h-7 flex items-center justify-center pill hairline border"
            >
              <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy)' }} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 mb-0.5">
          {WEEKDAY_LABELS.map((w) => (
            <p
              key={w}
              className="text-center text-[10px] font-medium py-0.5"
              style={{ color: 'var(--gray)' }}
            >
              {w}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-0.5">
          {cells.map((c) => {
            const key = isoKey(c.y, c.m, c.day);
            const sel = booking.date === key;
            const isToday = key === todayKey;
            if (!c.inMonth) {
              return (
                <div key={key} className="flex items-center justify-center h-8">
                  <span className="text-xs" style={{ color: 'var(--line)' }}>
                    {c.day}
                  </span>
                </div>
              );
            }
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDate(key)}
                className="flex items-center justify-center h-8 mx-auto w-8 rounded-xl relative"
                style={
                  sel
                    ? { background: 'linear-gradient(135deg, var(--accent), #5AC8FA)' }
                    : undefined
                }
              >
                <span
                  className="text-xs font-medium"
                  style={{ color: sel ? 'white' : 'var(--navy)' }}
                >
                  {c.day}
                </span>
                {isToday && !sel && (
                  <span
                    className="absolute bottom-1 w-1 h-1 rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {!booking.date ? (
        <div
          className="rounded-2xl border hairline bg-white/60 px-4 py-4 flex items-center justify-center gap-2 text-center"
          style={{ animation: 'fadein 0.2s ease forwards' }}
        >
          <Calendar className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <p className="text-xs font-medium" style={{ color: 'var(--gray)' }}>
            Select a date above to view available time slots
          </p>
        </div>
      ) : (
        <div style={{ animation: 'fadein 0.22s ease forwards' }}>
          <div className="mb-2.5">
            <h4 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
              Available Times for {formatIsoNice(booking.date)}
            </h4>
            <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
              Showing {svc.mins}-min slots with {booking.dentist}
            </p>
          </div>

          <div ref={dropdownRef} className="relative">
            {timeMenuOpen && (
              <div
                role="listbox"
                aria-label="Available appointment times"
                className="absolute bottom-full left-0 right-0 mb-2 rounded-2xl bg-white border border-slate-200/90 max-h-56 overflow-y-auto p-1.5 z-30"
                style={{
                  boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)',
                  animation: 'fadein 0.16s ease forwards',
                }}
              >
                {[
                  { label: 'Morning', entries: morningSlots },
                  { label: 'Afternoon', entries: afternoonSlots },
                ].map(
                  ({ label, entries }) =>
                    entries.length > 0 && (
                      <div key={label} className={label === 'Morning' ? 'mb-1' : ''}>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-2.5 pt-1.5 pb-1">
                          {label}
                        </p>
                        <div className="space-y-0.5">
                          {entries.map(({ time, isAvailable, statusLabel }) => {
                            const isSelected = booking.time === time;
                            if (!isAvailable) {
                              return (
                                <div
                                  key={time}
                                  aria-disabled="true"
                                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs opacity-45 text-slate-400 pointer-events-none select-none"
                                >
                                  <span className="font-medium">{time}</span>
                                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-400">
                                    {statusLabel}
                                  </span>
                                </div>
                              );
                            }
                            return (
                              <button
                                key={time}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  onSelectTime(time);
                                  setTimeMenuOpen(false);
                                }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors active:bg-blue-50 ${
                                  isSelected
                                    ? 'bg-blue-50 text-[#007AFF] font-semibold'
                                    : 'text-[#1C2B3A] font-medium hover:bg-slate-50'
                                }`}
                              >
                                <span>{time}</span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#007AFF]" strokeWidth={2.5} />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )
                )}
              </div>
            )}

            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={timeMenuOpen}
              onClick={() => setTimeMenuOpen((open) => !open)}
              className={`w-full h-11 px-3.5 rounded-2xl bg-white border shadow-sm flex items-center justify-between gap-2 transition-colors ${
                timeMenuOpen || booking.time ? 'border-blue-500' : 'hairline'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Clock
                  className="w-4 h-4 shrink-0"
                  style={{ color: timeMenuOpen || booking.time ? 'var(--accent)' : 'var(--gray)' }}
                />
                <span
                  className="text-sm font-medium truncate"
                  style={{ color: booking.time ? 'var(--navy)' : 'var(--gray)' }}
                >
                  {booking.time || 'Choose a time slot...'}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  timeMenuOpen ? 'rotate-180' : ''
                }`}
                style={{ color: 'var(--gray)' }}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Step3({ booking, onChangeNotes }) {
  const dentist = DENTISTS.find((d) => d.name === booking.dentist) || DENTISTS[0];
  const svc = SERVICES.find((s) => s.id === booking.service);
  const prep =
    PREP_NOTES[svc.id] ||
    'Let us know about any allergies, sensitivities, or concerns below.';

  return (
    <>
      <DentistCard dentist={dentist} />
      <div className="card border hairline p-4 mt-3 mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium" style={{ color: 'var(--navy)' }}>
            {svc.name}
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
            {formatIsoNice(booking.date)} • {booking.time}
          </p>
        </div>
        <span
          className="text-xs px-2 py-1 pill"
          style={{
            background: `${CAT_COLORS[svc.cat]}20`,
            color: CAT_COLORS[svc.cat],
          }}
        >
          {svc.cat}
        </span>
      </div>
      <div
        className="p-3 rounded-2xl flex items-start gap-2 mb-4"
        style={{
          background: 'color-mix(in srgb, var(--accent-soft) 70%, transparent)',
          border: '1px solid rgba(0,122,255,0.15)',
        }}
      >
        <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
        <p className="text-xs" style={{ color: 'var(--navy)' }}>
          {prep}
        </p>
      </div>
      <textarea
        value={booking.notes}
        onChange={(e) => onChangeNotes(e.target.value)}
        placeholder="Notes for your dentist, e.g., loose bracket"
        className="w-full p-3 card border hairline text-sm mb-2"
        rows={3}
        style={{ color: 'var(--navy)' }}
      />
    </>
  );
}

function Step4({ rescheduleMode }) {
  return (
    <div
      className="text-center py-8 fade-enter"
      style={{ animation: 'fadein .3s ease forwards' }}
    >
      <div
        className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
        style={{ background: 'var(--accent-soft)' }}
      >
        <Check className="w-8 h-8" style={{ color: 'var(--accent)' }} />
      </div>
      <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--navy)' }}>
        {rescheduleMode ? 'Reschedule confirmed' : 'Booking confirmed'}
      </h3>
      <p className="text-sm" style={{ color: 'var(--gray)' }}>
        Your Home dashboard has been updated.
      </p>
    </div>
  );
}

export function BookingSheet({
  step,
  booking,
  calendar,
  pickerOpen,
  rescheduleMode = false,
  rescheduleTitle = '',
  currentVisit = null,
  onClose,
  onSetStep,
  onTogglePicker,
  onSelectDentist,
  onSelectService,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
  onSelectTime,
  onChangeNotes,
  onConfirm,
  onCancelVisit,
}) {
  if (step === 0) return null;

  const title =
    step === 2
      ? rescheduleMode
        ? 'Select New Date & Time'
        : 'Date & Time'
      : step === 3
        ? rescheduleMode
          ? 'Review & Confirm'
          : 'Review & Notes'
        : null;
  const canContinueStep1 = Boolean(booking.service && booking.dentist);
  const canContinueStep2 = Boolean(booking.date && booking.time);
  const progressSteps = rescheduleMode ? [2, 3] : [1, 2, 3];

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div
        className="relative w-full glass-strong rounded-t-3xl rounded-b-none spring flex flex-col animate-sheet"
        style={{ maxHeight: '88vh' }}
      >
        <div className="relative px-5 pt-4 pb-3 shrink-0">
          <div
            className="w-10 h-1.5 pill mx-auto mb-3"
            style={{ background: 'var(--line)' }}
          />
          {step <= 3 && (
            <>
              <button
                type="button"
                aria-label="Close booking sheet"
                onClick={onClose}
                className="absolute top-3 right-4 w-9 h-9 flex items-center justify-center pill glass"
              >
                <X className="w-4 h-4" style={{ color: 'var(--navy)' }} />
              </button>
              <div className="flex gap-1 mb-1 pr-10">
                {progressSteps.map((i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 pill"
                    style={{ background: i <= step ? 'var(--accent)' : 'var(--line)' }}
                  />
                ))}
              </div>
            </>
          )}
          {title && (
            <h3 className="text-lg font-semibold mt-3 pr-10" style={{ color: 'var(--navy)' }}>
              {title}
            </h3>
          )}
          {rescheduleMode && step === 2 && (
            <p className="text-xs mt-1 font-medium" style={{ color: 'var(--gray)' }}>
              {booking.dentist} • {rescheduleTitle || 'Appointment'}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {step === 1 && (
            <Step1
              booking={booking}
              pickerOpen={pickerOpen}
              onTogglePicker={onTogglePicker}
              onSelectDentist={onSelectDentist}
              onSelectService={onSelectService}
            />
          )}
          {step === 2 && (
            <Step2
              booking={booking}
              calendar={calendar}
              currentVisit={currentVisit}
              onPrevMonth={onPrevMonth}
              onNextMonth={onNextMonth}
              onSelectDate={onSelectDate}
              onSelectTime={onSelectTime}
            />
          )}
          {step === 3 && <Step3 booking={booking} onChangeNotes={onChangeNotes} />}
          {step === 4 && <Step4 rescheduleMode={rescheduleMode} />}
        </div>

        <div className="px-5 pt-3 pb-5 shrink-0" style={{ borderTop: '1px solid var(--line)' }}>
          {step === 1 && (
            <button
              type="button"
              disabled={!canContinueStep1}
              onClick={() => onSetStep(2)}
              className="w-full h-11 pill text-white text-sm font-semibold"
              style={{
                background: !canContinueStep1 ? 'var(--gray)' : 'var(--accent)',
              }}
            >
              Continue
            </button>
          )}
          {step === 2 && (
            rescheduleMode ? (
              <button
                type="button"
                disabled={!canContinueStep2}
                onClick={() => onSetStep(3)}
                className="w-full h-11 pill text-white text-sm font-semibold"
                style={{
                  background: !canContinueStep2 ? 'var(--gray)' : 'var(--accent)',
                }}
              >
                Continue
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => onSetStep(1)}
                  className="flex-1 h-11 pill border hairline text-sm font-semibold"
                  style={{ color: 'var(--navy)' }}
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!canContinueStep2}
                  onClick={() => onSetStep(3)}
                  className="flex-1 h-11 pill text-white text-sm font-semibold"
                  style={{
                    background: !canContinueStep2 ? 'var(--gray)' : 'var(--accent)',
                  }}
                >
                  Continue
                </button>
              </div>
            )
          )}
          {step === 3 && (
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => onSetStep(2)}
                className="flex-1 h-11 pill border hairline text-sm font-semibold"
                style={{ color: 'var(--navy)' }}
              >
                Back
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 h-11 pill text-white text-sm font-semibold"
                style={{ background: 'var(--accent)' }}
              >
                {rescheduleMode ? 'Confirm Reschedule' : 'Confirm Booking'}
              </button>
            </div>
          )}
          {rescheduleMode && step >= 2 && step <= 3 && (
            <div className="mt-2.5 text-center">
              <button
                type="button"
                onClick={onCancelVisit}
                className="text-xs font-medium text-rose-500/90 active:opacity-70 transition-opacity"
              >
                Cancel Appointment
              </button>
            </div>
          )}
          {step === 4 && (
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 pill text-white text-sm font-semibold"
              style={{ background: 'var(--accent)' }}
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
