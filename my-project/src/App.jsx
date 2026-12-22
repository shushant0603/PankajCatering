import { useEffect, useState } from 'react';
import BottomNav from './components/BottomNav';
import HighlightsModal from './components/HighlightsModal';
import HomeScreen from './pages/HomeScreen';
import ExploreMenuScreen from './pages/ExploreMenuScreen';
import BookingSummaryScreen from './pages/BookingSummaryScreen';
import BookingsScreen from './pages/BookingsScreen';
import { FALLBACK_HIGHLIGHTS, FALLBACK_MENU, FALLBACK_PACKAGES } from './data/fallbackData';
import { fetchHighlights, fetchMenu, fetchPackages, postBooking } from './services/api';
import { buildWhatsAppUrl } from './utils/format';

const BOOKINGS_STORAGE_KEY = 'pankaj-catering-bookings-v1';

const getDefaultEventDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split('T')[0];
};

function App() {
  const [activeTab, setActiveTab] = useState('home'); // home | menu | plate | bookings
  const [packages, setPackages] = useState(FALLBACK_PACKAGES);
  const [menu, setMenu] = useState(FALLBACK_MENU);
  const [highlights, setHighlights] = useState(FALLBACK_HIGHLIGHTS);

  const [selectedOccasion, setSelectedOccasion] = useState('all');
  const [homeSearch, setHomeSearch] = useState('');
  const [menuSearch, setMenuSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Starters');
  const [vegOnly, setVegOnly] = useState(false);

  const [activeHighlight, setActiveHighlight] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);

  const [selectedItems, setSelectedItems] = useState([]);
  const [setupAddons, setSetupAddons] = useState(['setup-royal-buffet', 'setup-live-chaat']);
  const [guests, setGuests] = useState(350);
  const [eventDetails, setEventDetails] = useState({
    eventType: 'Wedding Reception',
    eventDate: getDefaultEventDate(),
    mealSlot: 'Dinner',
    venue: '',
    notes: '',
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installDismissed, setInstallDismissed] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([fetchPackages(), fetchMenu(), fetchHighlights()]).then(
      ([pkgs, dishes, stories]) => {
        if (!active) return;
        if (Array.isArray(pkgs) && pkgs.length) setPackages(pkgs);
        if (Array.isArray(dishes) && dishes.length) setMenu(dishes);
        if (Array.isArray(stories) && stories.length) setHighlights(stories);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors
    }
  }, [bookings]);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setShowInstallHelp(false);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      if (choice?.outcome === 'accepted') {
        setIsStandalone(true);
      }
      setDeferredPrompt(null);
      return;
    }
    setShowInstallHelp(true);
  };

  const handleToggleDish = (dish) => {
    setSelectedItems((prev) => {
      const exists = prev.some((item) => item.id === dish.id);
      if (exists) return prev.filter((item) => item.id !== dish.id);
      return [...prev, dish];
    });
  };

  const handleRemoveItem = (dishId) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== dishId));
  };

  const handleToggleAddon = (addon) => {
    setSetupAddons((prev) => {
      if (addon.exclusive) {
        return prev.includes(addon.id) ? [] : [addon.id];
      }
      const withoutExclusive = prev.filter((id) => id !== 'setup-drop-off');
      return withoutExclusive.includes(addon.id)
        ? withoutExclusive.filter((id) => id !== addon.id)
        : [...withoutExclusive, addon.id];
    });
  };

  const handleLoadPackage = (pkg) => {
    const matched = menu.filter((dish) => pkg.sampleItemIds?.includes(dish.id));
    setSelectedItems(matched);
    if (pkg.includesSetup?.length) setSetupAddons(pkg.includesSetup);
    setEventDetails((prev) => ({
      ...prev,
      eventType: pkg.occasion?.includes('wedding')
        ? 'Wedding Reception'
        : pkg.occasion?.includes('corporate')
          ? 'Corporate Event'
          : pkg.occasion?.includes('birthday')
            ? 'Birthday Party'
            : 'House Party',
    }));
    setActiveTab('plate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`${pkg.name} loaded into My Plate`);
  };

  const handleSendWhatsApp = async ({ dietLabel, pricePerPlate, totalEstimate }) => {
    const booking = {
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...eventDetails,
      guests,
      dietLabel,
      selectedItems,
      setupAddons,
      pricePerPlate,
      totalEstimate,
    };

    const url = buildWhatsAppUrl(booking);
    setBookings((prev) => [booking, ...prev]);
    postBooking(booking);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Quote saved & opened in WhatsApp');
  };

  const handleDeleteBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setShowNotifications(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#EFE7DA] flex justify-center">
      {/* Mobile-first app shell cleanly centered on desktop */}
      <div className="w-full max-w-md min-h-screen bg-[#FAF6F0] shadow-[0_0_50px_rgba(31,26,23,0.12)] relative">
        {activeTab === 'home' && (
          <HomeScreen
            packages={packages}
            highlights={highlights}
            selectedOccasion={selectedOccasion}
            onSelectOccasion={setSelectedOccasion}
            searchQuery={homeSearch}
            onSearchChange={setHomeSearch}
            onOpenSearchMenu={(q) => {
              setMenuSearch(q);
              handleTabChange('menu');
            }}
            onSelectHighlight={setActiveHighlight}
            onLoadPackage={handleLoadPackage}
            showInstall={!isStandalone && !installDismissed}
            onInstall={handleInstallApp}
            onDismissInstall={() => setInstallDismissed(true)}
            showNotifications={showNotifications}
            onToggleNotifications={() => setShowNotifications((prev) => !prev)}
          />
        )}

        {activeTab === 'menu' && (
          <ExploreMenuScreen
            menu={menu}
            selectedItems={selectedItems}
            vegOnly={vegOnly}
            onToggleVegOnly={() => setVegOnly((prev) => !prev)}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={menuSearch}
            onSearchChange={setMenuSearch}
            onToggleDish={handleToggleDish}
            onBack={() => handleTabChange('home')}
            onViewPlate={() => handleTabChange('plate')}
          />
        )}

        {activeTab === 'plate' && (
          <BookingSummaryScreen
            eventDetails={eventDetails}
            onUpdateEvent={(patch) => setEventDetails((prev) => ({ ...prev, ...patch }))}
            guests={guests}
            onChangeGuests={setGuests}
            selectedItems={selectedItems}
            onRemoveItem={handleRemoveItem}
            setupAddons={setupAddons}
            onToggleAddon={handleToggleAddon}
            onBack={() => handleTabChange('menu')}
            onExploreMenu={() => handleTabChange('menu')}
            onSendWhatsApp={handleSendWhatsApp}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingsScreen
            bookings={bookings}
            onDeleteBooking={handleDeleteBooking}
            onExploreMenu={() => handleTabChange('menu')}
          />
        )}

        <BottomNav
          activeTab={activeTab}
          onChangeTab={handleTabChange}
          plateCount={selectedItems.length}
          bookingsCount={bookings.length}
        />

        <HighlightsModal
          highlight={activeHighlight}
          onClose={() => setActiveHighlight(null)}
          onExploreMenu={() => {
            setActiveCategory('Live Counters');
            handleTabChange('menu');
          }}
        />

        {showInstallHelp && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install Pankaj Catering"
            onClick={() => setShowInstallHelp(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-white border border-[#EFE6D8] p-5 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-[#1F1A17]">Install Pankaj Catering</h3>
                <button
                  type="button"
                  onClick={() => setShowInstallHelp(false)}
                  className="w-8 h-8 rounded-full bg-[#FAF6F0] text-[#6B5E55] font-bold text-sm"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2 text-[12.5px] text-[#52463E] leading-relaxed">
                <p>
                  <strong className="text-[#1F1A17]">Android / Chrome:</strong> Tap browser menu (<strong>⋮</strong>) → <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
                <p>
                  <strong className="text-[#1F1A17]">iPhone (Safari):</strong> Tap <strong>Share</strong> icon → <strong>Add to Home Screen</strong>.
                </p>
                <p>
                  <strong className="text-[#1F1A17]">Desktop Chrome/Edge:</strong> Click the install icon (<strong>⊕</strong>) in the address bar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallHelp(false)}
                className="w-full rounded-xl bg-[#C67C2B] hover:bg-[#A6631C] text-white font-bold text-sm py-2.5 transition"
              >
                Got it
              </button>
            </div>
          </div>
        )}

        {toast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1F1A17] text-white text-xs font-semibold px-4 py-2 shadow-lg whitespace-nowrap">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
