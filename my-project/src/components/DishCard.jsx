import { Check, Plus } from 'lucide-react';
import { formatINR } from '../utils/format';

function DishCard({ dish, isAdded, onToggle }) {
  return (
    <article className="flex flex-col bg-white rounded-2xl border border-[#EFE6D8] overflow-hidden shadow-[0_4px_14px_rgba(31,26,23,0.04)]">
      <div className="relative aspect-[4/3] w-full bg-[#F5EDE1] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {/* Veg / Non-Veg Dot Badge */}
        <span
          title={dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          className={`absolute top-2 right-2 w-5 h-5 rounded-[4px] bg-white border-[1.5px] flex items-center justify-center shadow-xs ${
            dish.isVeg ? 'border-[#16A34A]' : 'border-[#DC2626]'
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              dish.isVeg ? 'bg-[#16A34A]' : 'bg-[#DC2626]'
            }`}
          />
        </span>

        {/* Price Pill */}
        <span className="absolute bottom-2 left-2 rounded-full bg-black/60 backdrop-blur-xs px-2 py-0.5 text-[10.5px] font-semibold text-white">
          {formatINR(dish.pricePerPlate)}/pl
        </span>
      </div>

      <div className="flex flex-col flex-1 p-2.5">
        <h3 className="text-[13.5px] font-bold text-[#1F1A17] leading-snug line-clamp-1">
          {dish.name}
        </h3>
        <p className="mt-0.5 text-[11px] leading-snug text-[#6B5E55] line-clamp-2 min-h-[30px]">
          {dish.description}
        </p>

        {dish.tags?.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {dish.tags.slice(0, 1).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#FAF2E6] px-2 py-0.5 text-[9.5px] font-semibold text-[#9C5F1C]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggle(dish)}
          className={`mt-auto pt-2.5 w-full`}
        >
          <span
            className={`w-full flex items-center justify-center gap-1 rounded-xl py-2 text-[12px] font-bold transition active:scale-[0.97] ${
              isAdded
                ? 'bg-[#16A34A] text-white shadow-xs'
                : 'bg-[#2BA859] hover:bg-[#1E924A] text-white shadow-xs'
            }`}
          >
            {isAdded ? (
              <>
                <span>Added</span>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
                <span>Add to Plate</span>
              </>
            )}
          </span>
        </button>
      </div>
    </article>
  );
}

export default DishCard;
