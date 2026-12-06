import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Info,
  Search,
  Sparkles,
} from 'lucide-react';
import { DENTAL_INSIGHTS, DENTISTS } from '../data/mockData';
import {
  BracesIcon,
  CheckupIcon,
  CleaningIcon,
  ToothIcon,
  WhiteningIcon,
} from './ToothIcon';

const FEATURED_SERVICES = [
  {
    id: 'brace_adjust',
    dentist: 'Dr. Reyes',
    title: 'Braces',
    subtitle: 'Wire care',
    Icon: BracesIcon,
    bg: '#E8F2FF',
    color: '#007AFF',
  },
  {
    id: 'cleaning',
    dentist: 'Dr. Santos',
    title: 'Cleaning',
    subtitle: 'Routine polish',
    Icon: CleaningIcon,
    bg: '#EBF5FF',
    color: '#0A84FF',
  },
  {
    id: 'whitening',
    dentist: 'Dr. Santos',
    title: 'Whitening',
    subtitle: 'Brighten smile',
    Icon: WhiteningIcon,
    bg: '#EEF4FF',
    color: '#5856D6',
  },
  {
    id: 'checkup',
    dentist: 'Dr. Santos',
    title: 'Checkup',
    subtitle: 'Oral exam',
    Icon: CheckupIcon,
    bg: '#E8F4FD',
    color: '#007AFF',
  },
];

export function HomeView({
  patientName,
  nextVisit,
  onOpenBooking,
  onOpenReschedule,
  onOpenGuide,
  onOpenInsights,
  onQuickBook,
  onAddIcs,
  onOpenCarePrep,
  onGoToTimeline,
}) {
  const homeInsights = DENTAL_INSIGHTS.slice(0, 3);
  const assignedDentist = nextVisit
    ? DENTISTS.find((d) => d.name === nextVisit.dentist) || DENTISTS[0]
    : null;

  return (
    <div className="px-5 pt-1 pb-24 space-y-4">
      {/* Greeting Hero */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-medium" style={{ color: 'var(--gray)' }}>
            Good Morning, {patientName}
          </p>
          <h1
            className="text-2xl font-bold leading-[1.15] tracking-tight mt-0.5"
            style={{ color: 'var(--navy)' }}
          >
            Take care of your{' '}
            <span style={{ color: 'var(--accent)' }}>smile.</span>
          </h1>
        </div>

        <div
          className="relative w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #DCEEFF 65%, #C8E3FF 100%)',
            boxShadow: '0 8px 20px -10px rgba(0, 122, 255, 0.35)',
          }}
        >
          <ToothIcon size={28} color="#007AFF" />
          <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center bg-white shadow-sm">
            <Sparkles className="w-3 h-3" style={{ color: '#007AFF' }} />
          </span>
        </div>
      </div>

      {/* Search Bar Trigger */}
      <button
        type="button"
        onClick={() => onOpenGuide('')}
        className="w-full flex items-center gap-2.5 bg-white rounded-2xl px-3.5 py-2.5 border hairline shadow-sm text-left spring active:scale-[0.99]"
      >
        <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--gray)' }} />
        <span className="text-sm truncate" style={{ color: 'var(--gray)' }}>
          Search procedures, symptoms, or care guides...
        </span>
      </button>

      {/* State-Aware Hero Section */}
      {nextVisit ? (
        /* State A: Active Patient — Upcoming Appointment */
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2
              className="text-[15px] font-bold tracking-tight"
              style={{ color: 'var(--navy)' }}
            >
              Upcoming Appointment
            </h2>
            <button
              type="button"
              onClick={onGoToTimeline}
              className="inline-flex items-center gap-0.5 text-xs font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              Timeline
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            className="relative overflow-hidden bg-white rounded-3xl p-4 border hairline"
            style={{ boxShadow: '0 12px 28px -14px rgba(0, 122, 255, 0.24)' }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ background: 'linear-gradient(90deg, var(--accent), #5AC8FA)' }}
            />
            <div className="flex items-start gap-3 pt-0.5">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: `${assignedDentist.color}18` }}
              >
                <ToothIcon size={21} color={assignedDentist.color} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p
                      className="text-base font-bold leading-snug truncate"
                      style={{ color: 'var(--navy)' }}
                    >
                      {nextVisit.title}
                    </p>
                    <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--gray)' }}>
                      {nextVisit.dentist} • {assignedDentist.location}
                    </p>
                  </div>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 pill text-white shrink-0"
                    style={{ background: 'var(--accent)' }}
                  >
                    In {nextVisit.daysAway} days
                  </span>
                </div>

                <div
                  className="flex items-center gap-3.5 mt-2.5 text-xs font-medium"
                  style={{ color: 'var(--navy)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    {nextVisit.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    {nextVisit.time}
                  </span>
                </div>
              </div>
            </div>

            {/* Inline Prep Note */}
            {nextVisit.carePrep?.[0] && (
              <button
                type="button"
                onClick={onOpenCarePrep}
                className="w-full text-left mt-3 px-3 py-2 rounded-xl flex items-center gap-2"
                style={{ background: 'var(--accent-soft)' }}
              >
                <Info className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                <p
                  className="text-[11px] leading-snug truncate"
                  style={{ color: 'var(--navy)' }}
                >
                  <span className="font-semibold">Prep Note:</span> {nextVisit.carePrep[0]}
                </p>
              </button>
            )}

            {/* Two Clean Equal-Width Actions */}
            <div className="flex gap-2.5 mt-3 pt-3 border-t hairline">
              <button
                type="button"
                onClick={onOpenReschedule}
                className="flex-1 h-9 text-xs font-semibold pill border hairline spring active:scale-[0.98]"
                style={{ color: 'var(--navy)' }}
              >
                Reschedule
              </button>
              <button
                type="button"
                onClick={onAddIcs}
                className="flex-1 h-9 text-xs font-semibold pill border hairline spring active:scale-[0.98]"
                style={{ color: 'var(--navy)' }}
              >
                Add to Calendar
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* State B: Empty / New Patient — Book Appointment Banner */
        <section>
          <div
            className="relative overflow-hidden rounded-3xl p-5 text-white"
            style={{
              background: 'linear-gradient(135deg, #2F80ED 0%, #1664E8 100%)',
              boxShadow: '0 16px 32px -14px rgba(22, 100, 232, 0.55)',
            }}
          >
            <div
              className="absolute -right-8 -bottom-10 w-40 h-40 rounded-full opacity-20"
              style={{ background: '#FFFFFF' }}
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="max-w-[62%]">
                <h2 className="text-lg font-bold leading-snug">Book Appointment</h2>
                <p className="text-xs text-white/85 mt-1 leading-relaxed">
                  Consult with trusted dentists anytime.
                </p>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="mt-4 inline-flex items-center gap-1.5 bg-white text-xs font-semibold px-4 py-2 pill shadow-sm spring active:scale-95"
                  style={{ color: '#1664E8' }}
                >
                  Book Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-white/25 backdrop-blur-md border border-white/40 p-2.5 flex flex-col justify-between shadow-lg">
                  <div className="flex justify-between px-1">
                    <span className="w-1.5 h-2.5 rounded-full bg-white/80" />
                    <span className="w-1.5 h-2.5 rounded-full bg-white/80" />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <span key={idx} className="h-2.5 rounded bg-white/55" />
                    ))}
                  </div>
                </div>
                <div
                  className="absolute -bottom-0.5 right-0.5 w-8 h-8 rounded-full flex items-center justify-center shadow-md border-2 border-white"
                  style={{ background: '#3897F0' }}
                >
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Our Services */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2
            className="text-[15px] font-bold tracking-tight"
            style={{ color: 'var(--navy)' }}
          >
            Our Services
          </h2>
          <button
            type="button"
            onClick={() => onOpenGuide('')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            View all
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {FEATURED_SERVICES.map(({ id, dentist, title, subtitle, Icon, bg, color }) => (
            <button
              key={id}
              type="button"
              onClick={() => onQuickBook(dentist, id)}
              className="bg-white rounded-2xl py-2.5 px-2 border hairline shadow-sm flex flex-col items-center text-center spring active:scale-95"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-1.5"
                style={{ background: bg }}
              >
                <Icon size={20} color={color} />
              </div>
              <p
                className="text-xs font-semibold leading-tight w-full"
                style={{ color: 'var(--navy)' }}
              >
                {title}
              </p>
              <p className="text-[10px] leading-tight mt-0.5 text-[#64748B] w-full">
                {subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Dental Insights */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2
            className="text-[15px] font-bold tracking-tight"
            style={{ color: 'var(--navy)' }}
          >
            Dental Insights
          </h2>
          <button
            type="button"
            onClick={() => onOpenInsights('all')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            View all
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {homeInsights.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenInsights(item.id)}
              className="w-full text-left bg-white rounded-2xl p-3 border hairline shadow-sm flex items-center gap-3 spring active:scale-[0.99]"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #E8F2FF 0%, #D4E8FF 100%)' }}
              >
                <ToothIcon size={20} color="#007AFF" />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-[11px] font-semibold uppercase tracking-wide"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.category}
                </p>
                <p
                  className="text-sm font-semibold leading-snug mt-0.5"
                  style={{ color: 'var(--navy)' }}
                >
                  {item.title}
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--gray)' }}>
                  {item.readTime}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--gray)' }} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
