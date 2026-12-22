import { useMemo } from 'react';
import { ArrowRight, ChevronLeft, Leaf, Search, X } from 'lucide-react';
import DishCard from '../components/DishCard';

const CATEGORIES = [
  'Starters',
  'Main Course',
  'Live Counters',
  'Breads & Rice',
  'Desserts',
  'Drinks',
];

function ExploreMenuScreen({
  menu,
  selectedItems,
  vegOnly,
  onToggleVegOnly,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onToggleDish,
  onBack,
  onViewPlate,
}) {
  const selectedIds = useMemo(
    () => new Set(selectedItems.map((item) => item.id)),
    [selectedItems]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((cat) => {
      counts[cat] = menu.filter(
        (dish) => dish.category === cat && (!vegOnly || dish.isVeg)
      ).length;
    });
    return counts;
  }, [menu, vegOnly]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menu.filter((dish) => {
      if (vegOnly && !dish.isVeg) return false;
      if (!q && dish.category !== activeCategory) return false;
      if (q) {
        return (
          dish.name.toLowerCase().includes(q) ||
          dish.description.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menu, vegOnly, activeCategory, searchQuery]);

  return (
    <div className={selectedItems.length > 0 ? 'pb-36' : 'pb-24'}>
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EFE6D8] px-4 pt-3 pb-0">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="w-9 h-9 rounded-full bg-white border border-[#EFE6D8] flex items-center justify-center text-[#1F1A17] active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold text-[#1F1A17]">Explore Menu</h1>
          <span className="w-9" aria-hidden="true" />
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 bg-white border border-[#EAE0D0] rounded-xl px-3 py-2 focus-within:border-[#C67C2B] transition">
          <Search className="w-4 h-4 text-[#8E7D70] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Menu"
            className="w-full bg-transparent text-[13.5px] text-[#1F1A17] placeholder-[#8E7D70] outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="text-[#8E7D70] hover:text-[#1F1A17]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Veg Only Toggle Pill Card */}
        <button
          type="button"
          onClick={onToggleVegOnly}
          role="switch"
          aria-checked={vegOnly}
          className="mt-2.5 w-full flex items-center justify-between rounded-xl bg-[#EAF7ED] border border-[#CFEAD6] px-3.5 py-2.5 transition"
        >
          <span className="flex items-center gap-2 text-[13.5px] font-bold text-[#1B6B36]">
            <Leaf className="w-4 h-4 fill-[#16A34A] text-[#16A34A]" />
            <span>Veg Only</span>
          </span>
          <span
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              vegOnly ? 'bg-[#16A34A]' : 'bg-[#C9C1B6]'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                vegOnly ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </span>
        </button>

        {/* Scrollable Underline Category Tabs */}
        {!searchQuery.trim() && (
          <div className="mt-2 flex gap-4 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`shrink-0 pb-2.5 pt-1 text-center border-b-2 transition ${
                    isActive
                      ? 'border-[#C67C2B] text-[#B36C1F] font-bold'
                      : 'border-transparent text-[#6B5E55] font-medium'
                  }`}
                >
                  <span className="block text-[12.5px] leading-tight whitespace-nowrap">
                    {category}
                  </span>
                  <span className="block text-[10.5px] opacity-80">
                    ({categoryCounts[category] || 0})
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* 2-Column Dish Grid */}
      <section className="px-4 pt-3.5">
        {searchQuery.trim() && (
          <p className="mb-3 text-xs font-semibold text-[#6B5E55]">
            Showing {filteredDishes.length} result{filteredDishes.length === 1 ? '' : 's'} for &ldquo;{searchQuery}&rdquo;
          </p>
        )}

        {filteredDishes.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white border border-[#EFE6D8] p-6 text-center">
            <p className="text-sm font-bold text-[#1F1A17]">No dishes found</p>
            <p className="mt-1 text-xs text-[#6B5E55]">
              Try clearing your search or turning off Veg Only.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isAdded={selectedIds.has(dish.id)}
                onToggle={onToggleDish}
              />
            ))}
          </div>
        )}
      </section>

      {/* Sticky Golden View My Plate Bar */}
      {selectedItems.length > 0 && (
        <div className="fixed bottom-[70px] left-1/2 -translate-x-1/2 w-full max-w-md px-3.5 z-30">
          <button
            type="button"
            onClick={onViewPlate}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#B87424] via-[#CF8832] to-[#B87424] text-white font-bold text-[14px] py-3.5 px-4 shadow-[0_10px_26px_rgba(184,116,36,0.38)] active:scale-[0.985] transition"
          >
            <span>
              {selectedItems.length} Item{selectedItems.length === 1 ? '' : 's'} Selected
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              View My Plate <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default ExploreMenuScreen;
