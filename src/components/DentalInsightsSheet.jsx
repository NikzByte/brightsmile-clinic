import { Lightbulb, Sparkles, X } from 'lucide-react';
import { DENTAL_INSIGHTS } from '../data/mockData';

export function DentalInsightsSheet({ viewMode, onClose, onViewAll }) {
  if (!viewMode) return null;

  const isAll = viewMode === 'all';
  const items = isAll
    ? DENTAL_INSIGHTS
    : DENTAL_INSIGHTS.filter((item) => item.id === viewMode);

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div
        className="relative w-full glass-strong rounded-t-3xl rounded-b-none spring flex flex-col animate-sheet"
        style={{ maxHeight: '86dvh' }}
      >
        <div className="px-5 pt-4 pb-3 shrink-0">
          <div
            className="w-10 h-1.5 pill mx-auto mb-3"
            style={{ background: 'var(--line)' }}
          />
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--navy)' }}>
                {isAll ? 'Dental Insights' : items[0]?.category || 'Dental Insight'}
              </h2>
              <p className="text-xs" style={{ color: 'var(--gray)' }}>
                {isAll
                  ? 'Evidence-based facts & daily care tips'
                  : 'Fact & daily care tip'}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close dental insights"
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center pill glass shrink-0"
            >
              <X className="w-4 h-4" style={{ color: 'var(--navy)' }} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl p-4 border hairline shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] font-medium px-2.5 py-0.5 pill"
                  style={{
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  {item.category}
                </span>
                <span className="text-[11px]" style={{ color: 'var(--gray)' }}>
                  {item.readTime}
                </span>
              </div>

              <h3
                className="text-sm font-semibold leading-snug"
                style={{ color: 'var(--navy)' }}
              >
                {item.title}
              </h3>

              <p
                className="text-xs leading-relaxed flex items-start gap-1.5"
                style={{ color: 'var(--gray)' }}
              >
                <Lightbulb
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: '#FF9500' }}
                />
                <span>
                  <strong style={{ color: 'var(--navy)' }}>Did you know?</strong>{' '}
                  {item.fact}
                </span>
              </p>

              <div
                className="px-2.5 py-2 rounded-xl flex items-start gap-2"
                style={{ background: 'var(--accent-soft)' }}
              >
                <Sparkles
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: 'var(--accent)' }}
                />
                <p
                  className="text-[11px] leading-snug"
                  style={{ color: 'var(--navy)' }}
                >
                  <span className="font-semibold">Tip:</span> {item.tip}
                </p>
              </div>
            </article>
          ))}

          {!isAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="w-full h-10 pill text-xs font-semibold border hairline bg-white/80"
              style={{ color: 'var(--accent)' }}
            >
              View all insights
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
