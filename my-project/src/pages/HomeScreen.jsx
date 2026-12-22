import { Search, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import OccasionSelector from '../components/OccasionSelector';
import { formatINR } from '../utils/format';

function HomeScreen({
  packages,
  highlights,
  selectedOccasion,
  onSelectOccasion,
  searchQuery,
  onSearchChange,
  onOpenSearchMenu,
  onSelectHighlight,
  onLoadPackage,
  showInstall,
  onInstall,
  onDismissInstall,
  showNotifications,
  onToggleNotifications,
}) {
  const filteredPackages = packages.filter((pkg) => {
    const matchesOccasion =
      selectedOccasion === 'all' || pkg.occasion?.includes(selectedOccasion);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      pkg.name.toLowerCase().includes(q) ||
      pkg.description.toLowerCase().includes(q) ||
      pkg.dietLabel.toLowerCase().includes(q);
    return matchesOccasion && matchesSearch;
  });

  return (
    <div className="pb-24">
      <Navbar
        showInstall={showInstall}
        onInstall={onInstall}
        onDismissInstall={onDismissInstall}
        showNotifications={showNotifications}
        onToggleNotifications={onToggleNotifications}
      />

      <div className="space-y-5 pt-3.5">
        {/* Greeting + Search */}
        <section className="px-4">
          <h2 className="text-[22px] font-extrabold tracking-tight text-[#1F1A17]">
            Namaste, Guest <span aria-hidden="true">👋</span>
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onOpenSearchMenu(searchQuery);
            }}
            className="mt-2.5 flex items-center gap-2 bg-white border border-[#EAE0D0] rounded-2xl px-3.5 py-2.5 shadow-[0_3px_12px_rgba(31,26,23,0.03)] focus-within:border-[#C67C2B] transition"
          >
            <Search className="w-4 h-4 text-[#8E7D70] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cuisines, events, packages..."
              className="w-full bg-transparent text-[13.5px] text-[#1F1A17] placeholder-[#8E7D70] outline-none"
            />
          </form>
        </section>

        {/* Choose Your Occasion */}
        <OccasionSelector
          selectedOccasion={selectedOccasion}
          onSelect={onSelectOccasion}
        />

        {/* Live Event Highlights (Stories row) */}
        <section>
          <h2 className="px-4 text-[16px] font-bold text-[#1F1A17] mb-3">
            Live Event Highlights
          </h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory">
            {highlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHighlight(item)}
                className="flex flex-col items-center gap-1.5 shrink-0 w-[78px] snap-start group active:scale-95 transition"
              >
                <span className="p-[2.5px] rounded-full bg-gradient-to-tr from-[#C67C2B] via-[#E5A74B] to-[#C67C2B] shadow-xs">
                  <span className="block w-[68px] h-[68px] rounded-full overflow-hidden border-2 border-[#FAF6F0] bg-[#EFE6D8]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </span>
                </span>
                <span className="text-[11px] font-semibold text-[#3C332D] leading-tight text-center line-clamp-1 w-full">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Popular Packages */}
        <section>
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-bold text-[#1F1A17]">
              {selectedOccasion === 'all' ? 'Popular Packages' : 'Matching Packages'}
            </h2>
            <button
              type="button"
              onClick={() => onOpenSearchMenu('')}
              className="text-xs font-bold text-[#C67C2B] hover:underline"
            >
              Customize →
            </button>
          </div>

          {filteredPackages.length === 0 ? (
            <div className="mx-4 rounded-2xl bg-white border border-[#EFE6D8] p-5 text-center">
              <p className="text-sm font-semibold text-[#1F1A17]">No matching packages</p>
              <button
                type="button"
                onClick={() => {
                  onSelectOccasion('all');
                  onSearchChange('');
                }}
                className="mt-2 text-xs font-bold text-[#C67C2B] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 pb-2 snap-x snap-mandatory">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  onClick={() => onLoadPackage(pkg)}
                  className="shrink-0 w-[238px] snap-start bg-white rounded-2xl border border-[#EFE6D8] overflow-hidden shadow-[0_6px_18px_rgba(31,26,23,0.06)] cursor-pointer active:scale-[0.98] transition"
                >
                  <div className="relative h-[132px] w-full bg-[#EFE6D8]">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {pkg.badge && (
                      <span
                        className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs ${
                          pkg.isVegOnly
                            ? 'bg-[#16A34A] text-white'
                            : 'bg-[#FFF3DC] text-[#9A5912]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-3">
                    <h3 className="text-[14.5px] font-bold text-[#1F1A17] truncate">
                      {pkg.name}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] text-[#6B5E55]">
                      {pkg.dietLabel} • {pkg.itemCount}+ Items
                    </p>
                    <div className="mt-2 pt-2 border-t border-[#F4EDE2] flex items-center justify-between">
                      <span className="text-[13.5px] font-extrabold text-[#1F1A17]">
                        {formatINR(pkg.pricePerPlate)}
                        <span className="text-[11px] font-medium text-[#6B5E55]">/plate</span>
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-[#5C4E44]">
                        {pkg.rating.toFixed(1)}
                        <Star className="w-3.5 h-3.5 fill-[#E59D2C] text-[#E59D2C]" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default HomeScreen;
