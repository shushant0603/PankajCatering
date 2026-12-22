import { MessageCircle } from 'lucide-react';

function WhatsAppButton({ onClick, disabled, label = 'Send Quote on WhatsApp', subtitle = 'Book via WhatsApp' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-2xl bg-[#25B95A] hover:bg-[#1FA14E] active:scale-[0.985] disabled:opacity-50 text-white py-3.5 px-4 shadow-[0_8px_20px_rgba(37,185,90,0.3)] flex items-center justify-center gap-3 transition"
    >
      <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
        <MessageCircle className="w-5 h-5 fill-white text-white" />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[15px] font-bold">{label}</span>
        {subtitle && <span className="block text-[11px] text-white/90">{subtitle}</span>}
      </span>
    </button>
  );
}

export default WhatsAppButton;
