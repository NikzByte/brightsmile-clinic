import { useState } from 'react';
import {
  Check,
  ChevronDown,
  CircleDashed,
  CircleDot,
  Info,
  Stethoscope,
} from 'lucide-react';

const STATUS_CONFIG = {
  done: { Icon: Check, color: 'var(--green)' },
  active: { Icon: CircleDot, color: 'var(--accent)' },
  future: { Icon: CircleDashed, color: 'var(--gray)' },
};

const TOTAL_VISITS = 18;

export function TimelineView({ timeline }) {
  const [expandedIdx, setExpandedIdx] = useState(null);

  const doneCount = timeline.filter((item) => item.status === 'done').length;
  const progressPct = Math.min(100, Math.round((doneCount / TOTAL_VISITS) * 100));

  return (
    <div className="px-5 pt-2 pb-28">
      <h2
        className="text-2xl font-bold tracking-tight mb-4"
        style={{ color: 'var(--navy)' }}
      >
        Treatment Timeline
      </h2>

      {/* Orthodontic Progress Summary Card */}
      <div className="relative card border hairline p-4 shadow-sm mb-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
            Active Orthodontic Plan
          </p>
          <span
            className="text-[11px] font-semibold px-2.5 py-0.5 pill shrink-0"
            style={{ background: '#E8F8EC', color: 'var(--green)' }}
          >
            On Track
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span className="font-medium">
            {doneCount} of {TOTAL_VISITS} visits completed
          </span>
          <span>Est. Completion: Feb 2028</span>
        </div>

        <div className="h-2 w-full rounded-full bg-[#E5E5EA] overflow-hidden mt-2.5">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, var(--accent), #5AC8FA)',
            }}
          />
        </div>
      </div>

      {/* Milestone List */}
      <div className="relative pl-2">
        {timeline.map((item, idx) => {
          const { Icon, color } = STATUS_CONFIG[item.status] || STATUS_CONFIG.future;
          const isFuture = item.status === 'future';
          const isActive = item.status === 'active';
          const isDone = item.status === 'done';
          const isExpanded = isDone && expandedIdx === idx;

          const cardInner = (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>
                  {item.title}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  {isDone && (
                    <>
                      <span
                        className="text-[11px] font-medium px-2 py-0.5 pill"
                        style={{ background: '#E8F8EC', color: 'var(--green)' }}
                      >
                        Completed
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        style={{ color: 'var(--gray)' }}
                      />
                    </>
                  )}
                  {isActive && (
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 pill"
                      style={{
                        background: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      Up Next
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs mt-1" style={{ color: 'var(--gray)' }}>
                {item.date}
              </p>
              {item.note && (
                <p className="text-xs mt-1" style={{ color: 'var(--gray)' }}>
                  {item.note}
                </p>
              )}

              {isExpanded && (
                <div
                  className="mt-3 pt-2.5 border-t hairline space-y-2"
                  style={{ animation: 'fadein 0.2s ease forwards' }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--navy)' }}>
                    <Stethoscope className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>
                      {item.dentist || 'Dr. Reyes'} • {item.room || 'Room 2A'}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--navy)' }}>
                    {item.clinicalNotes || item.note}
                  </p>

                  {item.aftercare && (
                    <div
                      className="px-2.5 py-2 rounded-xl flex items-start gap-2"
                      style={{ background: 'var(--accent-soft)' }}
                    >
                      <Info
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: 'var(--accent)' }}
                      />
                      <p className="text-[11px] leading-snug" style={{ color: 'var(--navy)' }}>
                        {item.aftercare}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          );

          return (
            <div key={`${item.title}-${idx}`} className="flex gap-4 pb-7 relative">
              {idx < timeline.length - 1 && (
                <div
                  className="absolute left-[15px] top-8 bottom-0 w-[2px]"
                  style={{ background: 'var(--line)' }}
                />
              )}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10"
                style={{
                  background: isFuture ? 'transparent' : color,
                  border: `2px ${isFuture ? 'dashed' : 'solid'} ${color}`,
                }}
              >
                <Icon className="w-4 h-4" style={{ color: isFuture ? color : 'white' }} />
              </div>

              {isDone ? (
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                  className="card border hairline p-3.5 flex-1 text-left shadow-sm active:scale-[0.99] transition-transform"
                >
                  {cardInner}
                </button>
              ) : (
                <div
                  className={`card ${
                    isActive ? 'border-[1.5px] shadow-sm' : 'border hairline'
                  } p-3.5 flex-1 ${isFuture ? 'opacity-65' : ''}`}
                  style={isActive ? { borderColor: 'var(--accent)' } : undefined}
                >
                  {cardInner}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
