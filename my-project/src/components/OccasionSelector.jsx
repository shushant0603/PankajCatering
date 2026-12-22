import { Briefcase, Cake, Crown, Home } from 'lucide-react';

const OCCASIONS = [
  { id: 'wedding', label: 'Wedding', Icon: Crown, bg: 'bg-[#FFF3DC]', ring: 'ring-[#F0D3A0]', text: 'text-[#B8731E]' },
  { id: 'birthday', label: 'Birthday', Icon: Cake, bg: 'bg-[#FCEBF0]', ring: 'ring-[#F4C8D6]', text: 'text-[#C2456E]' },
  { id: 'house-party', label: 'House Party', Icon: Home, bg: 'bg-[#FBEFE4]', ring: 'ring-[#F0CEB3]', text: 'text-[#B85E2B]' },
  { id: 'corporate', label: 'Corporate', Icon: Briefcase, bg: 'bg-[#ECECFA]', ring: 'ring-[#D0D0F2]', text: 'text-[#4F509E]' },
];

function OccasionSelector({ selectedOccasion, onSelect }) {
  return (
    <section className="px-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[16px] font-bold text-[#1F1A17]">Choose Your Occasion</h2>
        {selectedOccasion !== 'all' && (
          <button
            type="button"
            onClick={() => onSelect('all')}
            className="text-xs font-semibold text-[#C67C2B] hover:underline"
          >
            Show All
          </button>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {OCCASIONS.map(({ id, label, Icon, bg, ring, text }) => {
          const isSelected = selectedOccasion === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(isSelected ? 'all' : id)}
              className="flex flex-col items-center gap-1.5 group active:scale-95 transition"
            >
              <div
                className={`w-[62px] h-[62px] rounded-full ${bg} flex items-center justify-center transition ${
                  isSelected
                    ? `ring-2 ${ring} ring-offset-2 ring-offset-[#FAF6F0] shadow-sm scale-[1.03]`
                    : 'border border-black/5 shadow-2xs group-hover:shadow-xs'
                }`}
              >
                <Icon className={`w-7 h-7 ${text}`} strokeWidth={1.8} />
              </div>
              <span
                className={`text-[11.5px] leading-tight text-center ${
                  isSelected ? 'font-bold text-[#C67C2B]' : 'font-semibold text-[#3C332D]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default OccasionSelector;
