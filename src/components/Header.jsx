import { Bell } from 'lucide-react';
import { ToothIcon } from './ToothIcon';

export function Header({
  patientName = 'Sarah',
  unreadCount = 0,
  onHomeClick,
  onNotificationsClick,
  onProfileClick,
}) {
  const initial = patientName.trim().charAt(0).toUpperCase() || 'S';

  return (
    <header className="sticky top-0 z-20 px-5 pt-4 pb-2.5 flex items-center justify-between bg-transparent backdrop-blur-md">
      <button
        type="button"
        onClick={onHomeClick}
        className="flex items-center gap-2.5 active:opacity-75 transition-opacity"
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'var(--accent-soft)' }}
        >
          <ToothIcon size={19} color="var(--accent)" />
        </div>
        <span
          className="text-[17px] font-bold tracking-tight"
          style={{ color: 'var(--navy)' }}
        >
          BrightSmile Clinic
        </span>
      </button>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="Notifications"
          onClick={onNotificationsClick}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/80 border hairline shadow-sm active:scale-95 transition-transform"
        >
          <Bell className="w-[18px] h-[18px]" style={{ color: 'var(--navy)' }} />
          {unreadCount > 0 && (
            <span
              className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full"
              style={{ background: '#FF3B30' }}
            />
          )}
        </button>

        <button
          type="button"
          aria-label="Open profile"
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white border-2 border-white shadow-sm active:scale-95 transition-transform"
          style={{
            background: 'linear-gradient(135deg, #2F80ED 0%, #007AFF 100%)',
          }}
        >
          {initial}
        </button>
      </div>
    </header>
  );
}
