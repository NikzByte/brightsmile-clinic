import { Bell, Calendar, CheckCheck, Info, Route, X } from 'lucide-react';

const TYPE_ICON = {
  appointment: Calendar,
  prep: Info,
  timeline: Route,
};

export function NotificationsSheet({
  isOpen,
  notifications,
  onClose,
  onMarkRead,
  onMarkAllRead,
}) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 animate-backdrop"
        style={{ background: 'rgba(28,43,58,0.35)', backdropFilter: 'blur(4px)' }}
      />
      <div
        className="relative w-full glass-strong rounded-t-3xl rounded-b-none spring flex flex-col animate-sheet"
        style={{ maxHeight: '82dvh' }}
      >
        <div className="px-5 pt-4 pb-3 shrink-0">
          <div
            className="w-10 h-1.5 pill mx-auto mb-3"
            style={{ background: 'var(--line)' }}
          />
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--navy)' }}>
                Notifications
              </h2>
              <p className="text-xs" style={{ color: 'var(--gray)' }}>
                {unreadCount > 0
                  ? `${unreadCount} unread update${unreadCount > 1 ? 's' : ''}`
                  : 'All caught up'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 h-8 pill bg-white/80 border hairline"
                  style={{ color: 'var(--accent)' }}
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark read
                </button>
              )}
              <button
                type="button"
                aria-label="Close notifications"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center pill glass shrink-0"
              >
                <X className="w-4 h-4" style={{ color: 'var(--navy)' }} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-2.5">
          {notifications.length > 0 ? (
            notifications.map((item) => {
              const Icon = TYPE_ICON[item.type] || Bell;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onMarkRead(item.id)}
                  className="w-full text-left bg-white rounded-2xl p-3.5 border hairline shadow-sm flex items-start gap-3 transition-colors"
                  style={
                    item.unread
                      ? { borderColor: 'rgba(0,122,255,0.35)', background: '#F7FBFF' }
                      : undefined
                  }
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: item.unread ? 'var(--accent-soft)' : '#F2F2F7',
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: item.unread ? 'var(--accent)' : 'var(--gray)' }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{ color: 'var(--navy)' }}
                      >
                        {item.title}
                      </p>
                      <span className="text-[11px] shrink-0" style={{ color: 'var(--gray)' }}>
                        {item.time}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed mt-0.5"
                      style={{ color: 'var(--gray)' }}
                    >
                      {item.body}
                    </p>
                  </div>
                  {item.unread && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0 mt-2"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                </button>
              );
            })
          ) : (
            <div className="text-center py-10">
              <p className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
                No notifications yet
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--gray)' }}>
                Appointment reminders and updates will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
