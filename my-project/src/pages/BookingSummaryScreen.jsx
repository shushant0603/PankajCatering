import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Trash2,
} from 'lucide-react';
import GuestSlider from '../components/GuestSlider';
import WhatsAppButton from '../components/WhatsAppButton';
import {
  calculateEstimate,
  EVENT_TYPES,
  formatDisplayDate,
  formatINR,
  SETUP_ADDONS,
} from '../utils/format';

function BookingSummaryScreen({
  eventDetails,
  onUpdateEvent,
  guests,
  onChangeGuests,
  selectedItems,
  onRemoveItem,
  setupAddons,
  onToggleAddon,
  onBack,
  onExploreMenu,
  onSendWhatsApp,
}) {
  const [itemsOpen, setItemsOpen] = useState(false);

  const hasNonVeg = selectedItems.some((item) => !item.isVeg);
  const dietLabel =
    selectedItems.length === 0 ? 'Custom Menu' : hasNonVeg ? 'Veg & Non-Veg' : 'Pure Veg';

  const { pricePerPlate, totalEstimate } = calculateEstimate(
    selectedItems,
    setupAddons,
    guests
  );

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EFE6D8] px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 rounded-full bg-white border border-[#EFE6D8] flex items-center justify-center text-[#1F1A17] active:scale-95 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-center leading-tight">
          <h1 className="text-[17px] font-bold text-[#1F1A17]">Booking Summary</h1>
          <p className="text-[11px] font-medium text-[#6B5E55]">Review &amp; Cost</p>
        </div>
        <span className="w-9" aria-hidden="true" />
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {/* Event Details Card */}
        <section className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.03)] space-y-3">
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#F4EDE2] text-[12.5px]">
            <div className="space-y-0.5">
              <p>
                <span className="text-[#6B5E55]">Event: </span>
                <strong className="text-[#1F1A17]">{eventDetails.eventType}</strong>
              </p>
              <p>
                <span className="text-[#6B5E55]">Date: </span>
                <strong className="text-[#1F1A17]">
                  {formatDisplayDate(eventDetails.eventDate)} ({eventDetails.mealSlot})
                </strong>
              </p>
              <p>
                <span className="text-[#6B5E55]">Type: </span>
                <strong className={hasNonVeg ? 'text-[#B36C1F]' : 'text-[#16A34A]'}>
                  {dietLabel}
                </strong>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="block text-[10.5px] font-bold uppercase tracking-wide text-[#6B5E55] mb-1">
                Event Type
              </span>
              <select
                value={eventDetails.eventType}
                onChange={(e) => onUpdateEvent({ eventType: e.target.value })}
                className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6F0]/60 px-2.5 py-2 text-xs font-semibold text-[#1F1A17] outline-none focus:border-[#C67C2B]"
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[10.5px] font-bold uppercase tracking-wide text-[#6B5E55] mb-1">
                Meal Slot
              </span>
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#FAF6F0] border border-[#EAE0D0] p-0.5">
                {['Lunch', 'Dinner'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => onUpdateEvent({ mealSlot: slot })}
                    className={`rounded-lg py-1.5 text-xs font-bold transition ${
                      eventDetails.mealSlot === slot
                        ? 'bg-[#C67C2B] text-white shadow-xs'
                        : 'text-[#6B5E55]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="block text-[10.5px] font-bold uppercase tracking-wide text-[#6B5E55] mb-1">
                Event Date
              </span>
              <input
                type="date"
                value={eventDetails.eventDate}
                onChange={(e) => onUpdateEvent({ eventDate: e.target.value })}
                className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6F0]/60 px-2.5 py-1.5 text-xs font-semibold text-[#1F1A17] outline-none focus:border-[#C67C2B]"
              />
            </label>

            <label className="block">
              <span className="block text-[10.5px] font-bold uppercase tracking-wide text-[#6B5E55] mb-1">
                Venue / Area
              </span>
              <input
                type="text"
                value={eventDetails.venue}
                onChange={(e) => onUpdateEvent({ venue: e.target.value })}
                placeholder="e.g. Salt Lake, Park Street"
                className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6F0]/60 px-2.5 py-2 text-xs text-[#1F1A17] placeholder-[#9B8C80] outline-none focus:border-[#C67C2B]"
              />
            </label>
          </div>
        </section>

        {/* Estimated Guests Slider */}
        <GuestSlider value={guests} onChange={onChangeGuests} />

        {/* Selected Items Accordion */}
        <section className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.03)]">
          <button
            type="button"
            onClick={() => setItemsOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 text-left"
          >
            <div>
              <h3 className="text-[14px] font-bold text-[#1F1A17]">
                {selectedItems.length} Item{selectedItems.length === 1 ? '' : 's'} Selected
              </h3>
              {selectedItems.length > 0 ? (
                <div className="mt-2 flex items-center -space-x-2">
                  {selectedItems.slice(0, 6).map((item) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.name}
                      className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-xs"
                    />
                  ))}
                  {selectedItems.length > 6 && (
                    <span className="w-9 h-9 rounded-full bg-[#FFF3DC] border-2 border-white text-[11px] font-bold text-[#B36C1F] flex items-center justify-center">
                      +{selectedItems.length - 6}
                    </span>
                  )}
                </div>
              ) : (
                <p className="mt-1 text-xs text-[#6B5E55]">
                  No dishes added yet. Tap Menu to customize your plate.
                </p>
              )}
            </div>
            {itemsOpen ? (
              <ChevronUp className="w-5 h-5 text-[#6B5E55] shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#6B5E55] shrink-0" />
            )}
          </button>

          {itemsOpen && (
            <div className="mt-3 pt-3 border-t border-[#F4EDE2] space-y-2.5">
              {selectedItems.length === 0 ? (
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="w-full rounded-xl bg-[#FFF3DC] py-2.5 text-xs font-bold text-[#A6631C]"
                >
                  Browse Explore Menu →
                </button>
              ) : (
                <>
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-xl object-cover shrink-0 border border-[#EFE6D8]"
                        />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-bold text-[#1F1A17] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#6B5E55]">
                            {item.isVeg ? 'Veg' : 'Non-Veg'} • {formatINR(item.pricePerPlate)}/plate
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 rounded-lg text-[#B45309] hover:bg-[#FEE2E2] hover:text-[#DC2626] transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <label className="block pt-2">
                    <span className="block text-[10.5px] font-bold uppercase tracking-wide text-[#6B5E55] mb-1">
                      Special Notes (Optional)
                    </span>
                    <input
                      type="text"
                      value={eventDetails.notes}
                      onChange={(e) => onUpdateEvent({ notes: e.target.value })}
                      placeholder="e.g. Less spicy, Jain counter for 20 guests"
                      className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6F0]/60 px-3 py-2 text-xs text-[#1F1A17] placeholder-[#9B8C80] outline-none focus:border-[#C67C2B]"
                    />
                  </label>
                </>
              )}
            </div>
          )}
        </section>

        {/* Setup & Service Add-ons */}
        <section className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.03)]">
          <h3 className="text-[14px] font-bold text-[#1F1A17] mb-2.5">Setup &amp; Service</h3>
          <div className="space-y-2">
            {SETUP_ADDONS.map((addon) => {
              const checked = setupAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`flex items-start gap-2.5 rounded-xl border p-2.5 cursor-pointer transition ${
                    checked
                      ? 'bg-[#FFF9EF] border-[#DFC092]'
                      : 'bg-white border-[#EFE6D8]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleAddon(addon)}
                    className="mt-0.5 accent-[#C67C2B] w-4 h-4 shrink-0"
                  />
                  <div className="flex-1 min-w-0 leading-tight">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-bold text-[#1F1A17]">
                        {addon.label}
                      </span>
                      <span className="text-[11px] font-bold text-[#A6631C] shrink-0">
                        {addon.pricePerPlate > 0
                          ? `+${formatINR(addon.pricePerPlate)}/pl`
                          : 'Included'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#6B5E55]">{addon.description}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Dynamic Cost Breakdown Card */}
        <section className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.03)]">
          <div className="flex items-center justify-between text-[13px] pb-2 border-b border-[#F4EDE2]">
            <span className="text-[#6B5E55] font-medium">Estimated Cost:</span>
            <strong className="text-[#1F1A17] font-bold">
              {formatINR(pricePerPlate)} / plate
            </strong>
          </div>
          <div className="flex items-center justify-between pt-2.5">
            <span className="text-[15px] font-bold text-[#1F1A17]">Total Estimate:</span>
            <strong className="text-[19px] font-extrabold text-[#1F1A17]">
              {formatINR(totalEstimate)}
            </strong>
          </div>
          <p className="mt-2 text-[11px] text-[#7A6C62]">
            Final quote subject to customization &amp; consultation.
          </p>
        </section>

        {/* WhatsApp Primary CTA */}
        <div className="space-y-2 pt-0.5">
          <WhatsAppButton
            onClick={() =>
              onSendWhatsApp({
                dietLabel,
                pricePerPlate,
                totalEstimate,
              })
            }
          />
          <p className="flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#5A5048]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Caterer will instantly review your custom menu</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookingSummaryScreen;
