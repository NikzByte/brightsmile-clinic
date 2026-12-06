import { CheckCircle } from 'lucide-react';

export function CarePrepModal({ isOpen, carePrep, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div className="relative w-full glass-strong rounded-t-3xl rounded-b-none p-5 animate-sheet">
        <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--navy)' }}>
          Before your visit
        </h3>
        <ul className="space-y-2 mb-5">
          {carePrep.map((item, idx) => (
            <li
              key={idx}
              className="text-sm flex gap-2"
              style={{ color: 'var(--navy)' }}
            >
              <CheckCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: 'var(--green)' }}
              />
              {item}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 pill text-white text-sm font-semibold"
          style={{ background: 'var(--accent)' }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
