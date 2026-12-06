import {
  BellRing,
  CheckCircle,
  Mail,
  MapPin,
  Phone,
  Shield,
  Stethoscope,
} from 'lucide-react';
import { DENTISTS, PATIENT_PROFILE } from '../data/mockData';
import { ToothIcon } from './ToothIcon';

export function ProfileView({
  patientName,
  demoMode,
  nextVisit,
  remindersEnabled,
  onToggleReminders,
  onToggleDemo,
  onMarkCompleted,
  onClearVisit,
  onOpenBooking,
}) {
  const isAdmin = demoMode === 'admin';
  const initial = patientName.trim().charAt(0).toUpperCase() || 'S';
  const primaryDentist = DENTISTS[0];

  return (
    <div className="px-5 pt-2 pb-28 space-y-4">
      <h2
        className="text-2xl font-bold tracking-tight"
        style={{ color: 'var(--navy)' }}
      >
        Profile
      </h2>

      {/* Patient Identity Card */}
      <div className="card border hairline p-4 shadow-sm flex items-center gap-3.5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white border-2 border-white shadow-sm shrink-0"
          style={{ background: 'linear-gradient(135deg, #2F80ED 0%, #007AFF 100%)' }}
        >
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-base font-bold truncate" style={{ color: 'var(--navy)' }}>
            {PATIENT_PROFILE.fullName}
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
            Patient ID: {PATIENT_PROFILE.patientId}
          </p>
          <span
            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 pill mt-2"
            style={{ background: '#E8F8EC', color: 'var(--green)' }}
          >
            <CheckCircle className="w-3 h-3" />
            Forms Up to Date
          </span>
        </div>
      </div>

      {/* Primary Care Dentist */}
      <div className="card border hairline p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2.5">
          <p
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{ color: 'var(--gray)' }}
          >
            Primary Care Team
          </p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-xs font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            Book visit
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${primaryDentist.color}18` }}
          >
            <ToothIcon size={18} color={primaryDentist.color} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--navy)' }}>
              {primaryDentist.name}
            </p>
            <p className="text-xs truncate" style={{ color: 'var(--gray)' }}>
              {primaryDentist.specialty} • {primaryDentist.location}
            </p>
          </div>
        </div>
      </div>

      {/* Patient Details & Medical Info */}
      <div className="card border hairline p-4 shadow-sm space-y-3">
        <p
          className="text-[11px] font-semibold uppercase tracking-wide"
          style={{ color: 'var(--gray)' }}
        >
          Contact &amp; Care Details
        </p>
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span style={{ color: 'var(--navy)' }}>{PATIENT_PROFILE.phone}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span style={{ color: 'var(--navy)' }}>{PATIENT_PROFILE.email}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span style={{ color: 'var(--navy)' }}>{PATIENT_PROFILE.branch}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Shield className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span style={{ color: 'var(--navy)' }}>{PATIENT_PROFILE.plan}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Stethoscope className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span style={{ color: 'var(--navy)' }}>{PATIENT_PROFILE.allergies}</span>
          </div>
        </div>
      </div>

      {/* Preferences & Demo Controls */}
      <div className="space-y-2.5">
        <div className="card border hairline p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BellRing className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>
                Visit Reminders
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
                SMS &amp; push alerts 24 hrs prior
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={remindersEnabled}
            onClick={onToggleReminders}
            className="w-12 h-7 pill relative transition-colors shrink-0"
            style={{ background: remindersEnabled ? 'var(--accent)' : 'var(--line)' }}
          >
            <span
              className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all"
              style={{ left: remindersEnabled ? '22px' : '2px' }}
            />
          </button>
        </div>

        <div className="card border hairline p-4 shadow-sm flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>
              Switch to Dentist/Admin View
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>
              Demo mode for clinic staff
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isAdmin}
            onClick={onToggleDemo}
            className="w-12 h-7 pill relative transition-colors shrink-0"
            style={{ background: isAdmin ? 'var(--accent)' : 'var(--line)' }}
          >
            <span
              className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all"
              style={{ left: isAdmin ? '22px' : '2px' }}
            />
          </button>
        </div>

        {isAdmin && (
          <div className="card border hairline p-4 shadow-sm space-y-2.5">
            <p className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
              Today&apos;s appointment
            </p>
            {nextVisit ? (
              <>
                <p className="text-xs" style={{ color: 'var(--gray)' }}>
                  {nextVisit.title} — {patientName}, {nextVisit.date}
                </p>
                <button
                  type="button"
                  onClick={onMarkCompleted}
                  className="w-full h-11 text-sm font-semibold pill text-white"
                  style={{ background: 'var(--accent)' }}
                >
                  Mark Completed &amp; schedule follow-up (+4 wks)
                </button>
                <button
                  type="button"
                  onClick={onClearVisit}
                  className="w-full h-9 text-xs font-semibold pill border hairline"
                  style={{ color: 'var(--gray)' }}
                >
                  Cancel Visit (Preview Empty Home State)
                </button>
              </>
            ) : (
              <p className="text-xs" style={{ color: 'var(--gray)' }}>
                No upcoming appointment scheduled.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
