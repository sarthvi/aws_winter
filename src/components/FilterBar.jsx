export default function FilterBar({ filter, onChange, counts, visibleCount }) {
  const options = [
    { id: 'ALL', label: 'All', count: counts.total },
    { id: 'AVAILABLE', label: 'Available', count: counts.available },
    { id: 'CLAIMED', label: 'Claimed', count: counts.claimed },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="tablist"
        aria-label="Filter bundles by status"
        className="inline-flex w-fit items-center gap-1 rounded-full border border-[#ADBBDA]/65 bg-white/50 p-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_18px_-12px_rgba(61,82,160,0.14)]"
      >
        {options.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              className={`focus-ring inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                active
                  ? 'bg-gradient-to-b from-[#4C63B8] to-[#3D52A0] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_-4px_rgba(61,82,160,0.42)]'
                  : 'text-[#556696] hover:bg-white/65 hover:text-[#3D52A0]'
              }`}
            >
              <span>{opt.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-[#ADBBDA]/28 text-[#6E7FAD]'
                }`}
              >
                {opt.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-medium tracking-wide text-[#7585B2]">
        Showing{' '}
        <span className="font-semibold text-[#3D52A0] tabular-nums">
          {visibleCount}
        </span>{' '}
        {visibleCount === 1 ? 'bundle' : 'bundles'}
      </p>
    </div>
  );
}
