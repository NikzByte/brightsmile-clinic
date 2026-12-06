import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Info,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import { CAT_COLORS, DENTISTS, SERVICES } from '../data/mockData';

const CATEGORIES = ['All', 'Braces', 'General', 'Surgery', 'Urgent'];

export function TreatmentGuideSheet({
  isOpen,
  initialQuery = '',
  onClose,
  onBookService,
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCat, setActiveCat] = useState('All');

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      setActiveCat('All');
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = SERVICES.filter((s) => {
    const matchesCat = activeCat === 'All' || s.cat === activeCat;
    if (!matchesCat) return false;
    if (!trimmed) return true;
    const dentist = DENTISTS.find((d) => d.name === s.dentist);
    return (
      s.name.toLowerCase().includes(trimmed) ||
      s.cat.toLowerCase().includes(trimmed) ||
      (s.displayCat && s.displayCat.toLowerCase().includes(trimmed)) ||
      s.dentist.toLowerCase().includes(trimmed) ||
      (dentist && dentist.specialty.toLowerCase().includes(trimmed)) ||
      s.description.toLowerCase().includes(trimmed) ||
      s.keywords.some((kw) => kw.toLowerCase().includes(trimmed))
    );
  });

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div
        className="relative w-full glass-strong rounded-t-3xl rounded-b-none spring flex flex-col animate-sheet"
        style={{ height: '90dvh' }}
      >
        {/* Sheet Header */}
        <div className="px-5 pt-4 pb-3 shrink-0">
          <div
            className="w-10 h-1.5 pill mx-auto mb-3"
            style={{ background: 'var(--line)' }}
          />
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--navy)' }}>
                Treatment &amp; Symptom Guide
              </h2>
              <p className="text-xs" style={{ color: 'var(--gray)' }}>
                Search by procedure, symptom, or care tip
              </p>
            </div>
            <button
              type="button"
              aria-label="Close guide"
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center pill glass shrink-0"
            >
              <X className="w-4 h-4" style={{ color: 'var(--navy)' }} />
            </button>
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-2 bg-white rounded-2xl px-3 py-2.5 border hairline shadow-sm">
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--gray)' }} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., poking wire, stains, toothache..."
              className="w-full bg-transparent text-sm outline-none"
              style={{ color: 'var(--navy)' }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                style={{ color: 'var(--gray)' }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex gap-1.5 mt-2.5 overflow-x-auto pb-0.5">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className="text-xs font-medium px-3 py-1 pill border shrink-0 transition-colors"
                  style={
                    isSelected
                      ? {
                          background: 'var(--accent)',
                          color: 'white',
                          borderColor: 'var(--accent)',
                        }
                      : {
                          background: 'rgba(255,255,255,0.75)',
                          color: 'var(--navy)',
                          borderColor: 'var(--line)',
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guide Cards */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
          {filtered.length > 0 ? (
            filtered.map((s) => {
              const dentist =
                DENTISTS.find((d) => d.name === s.dentist) || DENTISTS[0];
              const badgeColor = CAT_COLORS[s.cat] || 'var(--accent)';

              return (
                <div
                  key={s.id}
                  className="bg-white rounded-3xl p-4 border hairline shadow-sm space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="text-sm font-semibold flex items-center gap-1.5 leading-snug"
                      style={{ color: 'var(--navy)' }}
                    >
                      {s.urgent && (
                        <AlertTriangle
                          className="w-4 h-4 shrink-0"
                          style={{ color: '#FF9500' }}
                        />
                      )}
                      {s.name}
                    </h3>
                    <span
                      className="text-[11px] font-medium px-2.5 py-0.5 pill shrink-0"
                      style={{
                        background: `${badgeColor}1F`,
                        color: badgeColor,
                      }}
                    >
                      {s.displayCat || s.cat}
                    </span>
                  </div>

                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--gray)' }}
                  >
                    {s.description}
                  </p>

                  {/* Quick Logistics Row */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                    <span
                      className="inline-flex items-center gap-1 font-medium"
                      style={{ color: 'var(--navy)' }}
                    >
                      <Clock className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      {s.mins} mins
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-medium"
                      style={{ color: 'var(--navy)' }}
                    >
                      <Stethoscope
                        className="w-3.5 h-3.5"
                        style={{ color: 'var(--accent)' }}
                      />
                      {dentist.name} • {dentist.specialty}
                    </span>
                  </div>

                  {/* Prep Tip */}
                  <div
                    className="px-2.5 py-2 rounded-xl flex items-start gap-2"
                    style={{ background: 'var(--accent-soft)' }}
                  >
                    <Info
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                    <p
                      className="text-[11px] leading-snug"
                      style={{ color: 'var(--navy)' }}
                    >
                      <span className="font-semibold">Prep Tip:</span> {s.prepTip}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(s.dentist, s.id)}
                    className="w-full h-10 pill text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 spring active:scale-[0.99]"
                    style={{ background: 'var(--accent)' }}
                  >
                    Book This Service
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <p className="text-sm font-medium" style={{ color: 'var(--navy)' }}>
                No matching treatments found
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--gray)' }}>
                Try searching &ldquo;braces&rdquo;, &ldquo;toothache&rdquo;, or
                &ldquo;cleaning&rdquo;.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
