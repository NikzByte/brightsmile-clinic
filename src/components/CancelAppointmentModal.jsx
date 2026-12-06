import { AlertTriangle } from 'lucide-react';

export function CancelAppointmentModal({ isOpen, nextVisit, onKeep, onConfirmCancel }) {
  if (!isOpen || !nextVisit) return null;

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onKeep}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div className="relative w-full glass-strong rounded-t-3xl rounded-b-none p-5 animate-sheet">
        <div
          className="w-10 h-1.5 pill mx-auto mb-4"
          style={{ background: 'var(--line)' }}
        />
        <div className="flex items-start gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: '#FF3B301A' }}
          >
            <AlertTriangle className="w-5 h-5" style={{ color: '#FF3B30' }} />
          </div>
          <div>
            <h3 className="text-lg font-semibold" style={{ color: 'var(--navy)' }}>
              Cancel Appointment?
            </h3>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--gray)' }}>
              Are you sure you want to cancel your{' '}
              <span className="font-semibold" style={{ color: 'var(--navy)' }}>
                {nextVisit.title}
              </span>{' '}
              with {nextVisit.dentist} on {nextVisit.date} at {nextVisit.time}?
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onKeep}
            className="flex-1 h-11 pill border hairline text-sm font-semibold bg-white"
            style={{ color: 'var(--navy)' }}
          >
            Keep Visit
          </button>
          <button
            type="button"
            onClick={onConfirmCancel}
            className="flex-1 h-11 pill text-sm font-semibold text-white"
            style={{ background: '#FF3B30' }}
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
