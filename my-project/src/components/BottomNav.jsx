import { BookOpen, CalendarCheck2, Home, UtensilsCrossed } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'menu', label: 'Menu', Icon: BookOpen },
  { id: 'plate', label: 'My Plate', Icon: UtensilsCrossed },
  { id: 'bookings', label: 'Bookings', Icon: CalendarCheck2 },
];

function BottomNav({ activeTab, onChangeTab, plateCount, bookingsCount }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-white/95 backdrop-blur-md border-t border-[#EFE6D8] shadow-[0_-6px_24px_rgba(31,26,23,0.06)] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-4 gap-1">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          const badge = id === 'plate' ? plateCount : id === 'bookings' ? bookingsCount : 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition ${
                isActive ? 'text-[#C67C2B]' : 'text-[#7A6C62] hover:text-[#1F1A17]'
              }`}
            >
              {isActive && (
                <span className="absolute -top-2 w-8 h-0.5 rounded-full bg-[#C67C2B]" />
              )}
              <span className="relative">
                <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.4 : 1.9} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#16A34A] text-white text-[9.5px] font-bold flex items-center justify-center ring-2 ring-white">
                    {badge}
                  </span>
                )}
              </span>
              <span className={`text-[11px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
