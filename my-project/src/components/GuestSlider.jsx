const TICKS = [50, 200, 400, 600, 800, '1000+'];

function GuestSlider({ value, onChange }) {
  const min = 50;
  const max = 1000;
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="bg-white rounded-2xl border border-[#EFE6D8] p-4 shadow-[0_3px_12px_rgba(31,26,23,0.03)]">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-[14px] font-bold text-[#1F1A17]">Estimated Guests</h3>
        <span className="rounded-full bg-[#FFF3DC] px-2.5 py-0.5 text-[12.5px] font-bold text-[#B36C1F]">
          {value >= 1000 ? '1000+ Guests' : `${value} Guests`}
        </span>
      </div>

      <div className="mt-4 px-0.5">
        <input
          type="range"
          min={min}
          max={max}
          step={25}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Estimated guests"
          className="utsav-slider w-full"
          style={{
            background: `linear-gradient(to right, #C67C2B 0%, #C67C2B ${percent}%, #EAE0D0 ${percent}%, #EAE0D0 100%)`,
          }}
        />
        <div className="mt-2 flex items-center justify-between text-[10.5px] font-medium text-[#7A6C62]">
          {TICKS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GuestSlider;
