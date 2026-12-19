import { CheckCircle2, Layers, Sparkles } from 'lucide-react';

export default function SummaryStrip({ total, available, claimed, isLoading }) {
  const claimedPct = total > 0 ? Math.round((claimed / total) * 100) : 0;

  const tiles = [
    {
      label: 'Total Bundles',
      value: total,
      caption: total === 1 ? 'Active record' : 'Tracked records',
      icon: Layers,
      accentDot: 'bg-[#8697C4]',
      valueClass: 'text-[#3D52A0]',
      iconWrap: 'bg-[#EDE8F5]/80 text-[#3D52A0] border-[#ADBBDA]/60',
    },
    {
      label: 'Available',
      value: available,
      caption: total > 0 ? `${Math.round((available / total) * 100)}% ready to claim` : 'Awaiting donations',
      icon: Sparkles,
      accentDot: 'bg-[#7091E6] shadow-[0_0_0_3px_rgba(112,145,230,0.22)]',
      valueClass: 'text-[#3D52A0]',
      iconWrap: 'bg-[#7091E6]/12 text-[#3D52A0] border-[#7091E6]/35',
    },
    {
      label: 'Claimed',
      value: claimed,
      caption: total > 0 ? `${claimedPct}% dispatched` : 'None claimed yet',
      icon: CheckCircle2,
      accentDot: 'bg-[#8697C4]/80',
      valueClass: 'text-[#5C6E9F]',
      iconWrap: 'bg-[#8697C4]/12 text-[#8697C4] border-[#ADBBDA]/55',
    },
  ];

  return (
    <section aria-label="Bundle summary" className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
      {tiles.map((tile) => {
        const Icon = tile.icon;
        return (
          <div
            key={tile.label}
            className="glass-surface relative overflow-hidden rounded-2xl px-5 py-4"
          >
            {/* Delicate metallic top highlight hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent"
            />
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${tile.accentDot}`} />
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#8697C4]">
                    {tile.label}
                  </p>
                </div>

                {isLoading ? (
                  <div className="skeleton-shimmer mt-2.5 h-8 w-16 rounded-lg" />
                ) : (
                  <p
                    className={`font-display mt-1.5 text-3xl font-bold tracking-[-0.03em] tabular-nums ${tile.valueClass}`}
                  >
                    {tile.value}
                  </p>
                )}

                <p className="mt-1 text-xs text-[#6F7FAD]">{tile.caption}</p>
              </div>

              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${tile.iconWrap}`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.9} />
              </div>
            </div>

            {tile.label === 'Claimed' && !isLoading && total > 0 && (
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#ADBBDA]/30">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7091E6] to-[#3D52A0] transition-all duration-500 ease-out"
                  style={{ width: `${claimedPct}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
