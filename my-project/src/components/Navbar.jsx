import { Bell, Download, MapPin, X } from 'lucide-react';

function Navbar({ showInstall, onInstall, onDismissInstall, showNotifications, onToggleNotifications }) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EFE6D8]/80 px-4 pt-3 pb-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/icons/icon-192.png"
            alt="Pankaj Catering"
            className="w-10 h-10 rounded-full object-cover border border-[#E5D3B8] shadow-xs shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <h1 className="text-[17px] font-bold tracking-tight text-[#A6631C] truncate">
              Pankaj Catering
            </h1>
            <p className="flex items-center gap-1 text-[11.5px] font-medium text-[#6B5E55]">
              <MapPin className="w-3 h-3 text-[#C67C2B] shrink-0" />
              <span className="truncate">Kolkata, India</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleNotifications}
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-full bg-white border border-[#EFE6D8] flex items-center justify-center text-[#1F1A17] shadow-xs active:scale-95 transition"
        >
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#D97706] ring-2 ring-white" />
        </button>
      </div>

      {showInstall && (
        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl bg-[#FFF6E5] border border-[#EAD4AE] px-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <Download className="w-4 h-4 text-[#C67C2B] shrink-0" />
            <p className="text-xs font-semibold text-[#5C3A14] truncate">
              Install Pankaj Catering app
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onInstall}
              className="rounded-full bg-[#C67C2B] px-3 py-1 text-[11px] font-bold text-white shadow-xs active:scale-95 transition"
            >
              Install
            </button>
            <button
              type="button"
              onClick={onDismissInstall}
              aria-label="Dismiss install banner"
              className="p-1 text-[#8E7354] hover:text-[#1F1A17]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {showNotifications && (
        <div className="mt-2 rounded-2xl bg-white border border-[#EFE6D8] p-3 shadow-md text-xs space-y-1.5">
          <p className="font-bold text-[#1F1A17]">Festive Wedding Season Offer</p>
          <p className="text-[#6B5E55]">
            Book 300+ guests before month-end and get a complimentary Live Mocktail Bar counter.
          </p>
        </div>
      )}
    </header>
  );
}

export default Navbar;
