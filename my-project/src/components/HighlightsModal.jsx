import { CheckCircle2, X } from 'lucide-react';

function HighlightsModal({ highlight, onClose, onExploreMenu }) {
  if (!highlight) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={highlight.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl overflow-hidden bg-white shadow-2xl border border-[#EFE6D8]"
      >
        <div className="relative aspect-[4/3] w-full bg-[#EFE6D8]">
          <img
            src={highlight.image}
            alt={highlight.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-xs hover:bg-black/65 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FCDCA5]">
              Live Setup Highlight
            </p>
            <h3 className="text-xl font-bold leading-tight">{highlight.title}</h3>
            <p className="text-xs text-white/85">{highlight.subtitle}</p>
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          <p className="text-[13.5px] leading-relaxed text-[#52463E]">
            {highlight.description}
          </p>

          {highlight.highlights?.length > 0 && (
            <ul className="space-y-1.5">
              {highlight.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2 text-xs font-medium text-[#2E2520]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreMenu();
            }}
            className="w-full rounded-2xl bg-[#C67C2B] hover:bg-[#A6631C] text-white font-bold text-sm py-3 shadow-sm active:scale-[0.98] transition"
          >
            Explore Matching Menu →
          </button>
        </div>
      </div>
    </div>
  );
}

export default HighlightsModal;
