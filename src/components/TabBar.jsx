import { CalendarPlus, Home, Route, User } from 'lucide-react';

const TABS = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'book', icon: CalendarPlus, label: 'Book' },
  { id: 'timeline', icon: Route, label: 'Timeline' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export function TabBar({ activeTab, onSelectTab, onOpenBooking }) {
  const handleTabClick = (id) => {
    if (id === 'book') {
      onOpenBooking();
    } else {
      onSelectTab(id);
    }
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto z-30 glass"
      style={{
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: 'none',
        borderRadius: 0,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <div className="flex justify-around items-center h-16">
        {TABS.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          const color = isActive ? 'var(--accent)' : 'var(--gray)';
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabClick(id)}
              className="flex flex-col items-center justify-center gap-1 w-16 h-11 my-auto"
            >
              <Icon className="w-5 h-5" style={{ color }} />
              <span
                className={`text-[11px] ${isActive ? 'font-semibold' : 'font-medium'}`}
                style={{ color }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
