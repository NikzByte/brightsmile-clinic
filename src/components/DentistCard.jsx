import { MapPin, Star } from 'lucide-react';
import { ToothIcon } from './ToothIcon';

export function DentistCard({ dentist, action = null }) {
  return (
    <div className="flex items-start gap-3 p-3 card border hairline">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
        style={{ background: `${dentist.color}1A` }}
      >
        <ToothIcon size={22} color={dentist.color} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--navy)' }}>
              {dentist.name}
            </p>
            <p className="text-xs truncate" style={{ color: 'var(--gray)' }}>
              {dentist.specialty} • {dentist.clinic}
            </p>
          </div>
          {action}
        </div>
        <div className="flex items-center gap-3 mt-1.5">
          <span
            className="flex items-center gap-1 text-xs font-medium"
            style={{ color: 'var(--navy)' }}
          >
            <Star className="w-3 h-3" style={{ color: '#FF9500' }} />
            {dentist.rating}
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--gray)' }}>
            <MapPin className="w-3 h-3" />
            {dentist.location}
          </span>
        </div>
      </div>
    </div>
  );
}
