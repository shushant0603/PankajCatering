import { Calendar, MessageCircle, Trash2, Users } from 'lucide-react';
import { buildWhatsAppUrl, formatDisplayDate, formatINR } from '../utils/format';

function BookingsScreen({ bookings, onDeleteBooking, onExploreMenu }) {
  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EFE6D8] px-4 py-3.5">
        <h1 className="text-[18px] font-bold text-[#1F1A17]">Bookings &amp; Inquiries</h1>
        <p className="text-[11.5px] text-[#6B5E55]">
          Your saved WhatsApp quote requests
        </p>
      </header>

      <div className="px-4 pt-4 space-y-3">
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EFE6D8] p-6 text-center shadow-[0_3px_12px_rgba(31,26,23,0.03)]">
            <p className="text-sm font-bold text-[#1F1A17]">No quote requests yet</p>
            <p className="mt-1 text-xs text-[#6B5E55]">
              Build your custom plate and send your first quote on WhatsApp.
            </p>
            <button
              type="button"
              onClick={onExploreMenu}
              className="mt-4 rounded-xl bg-[#C67C2B] text-white text-xs font-bold px-5 py-2.5 shadow-xs active:scale-95 transition"
            >
              Explore Menu →
            </button>
          </div>
        ) : (
          bookings.map((bk) => (
            <article
              key={bk.id}
              className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.04)] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-[#EAF7ED] px-2 py-0.5 text-[10px] font-bold text-[#16A34A] mb-1">
                    Sent on WhatsApp
                  </span>
                  <h3 className="text-[15px] font-bold text-[#1F1A17]">{bk.eventType}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteBooking(bk.id)}
                  aria-label="Delete booking"
                  className="p-1.5 rounded-lg text-[#9B8C80] hover:bg-[#FEE2E2] hover:text-[#DC2626] transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B5E55]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#C67C2B]" />
                  {formatDisplayDate(bk.eventDate)} ({bk.mealSlot})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#C67C2B]" />
                  {bk.guests >= 1000 ? '1000+' : bk.guests} guests
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F4EDE2]">
                <div>
                  <p className="text-[10.5px] text-[#6B5E55]">
                    {bk.selectedItems?.length || 0} dishes • {formatINR(bk.pricePerPlate)}/plate
                  </p>
                  <p className="text-[15px] font-extrabold text-[#1F1A17]">
                    {formatINR(bk.totalEstimate)}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(bk)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25B95A] hover:bg-[#1FA14E] text-white text-xs font-bold px-3.5 py-2 shadow-xs transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Resend</span>
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default BookingsScreen;
