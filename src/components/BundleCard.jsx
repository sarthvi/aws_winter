import { useState } from 'react';
import { Check, Copy, Loader2, MapPin, Package } from 'lucide-react';

export default function BundleCard({ bundle, onClaim, isClaiming, index }) {
  const [copied, setCopied] = useState(false);

  const status = String(bundle.status || 'AVAILABLE').toUpperCase();
  const isAvailable = status === 'AVAILABLE';
  const bundleId = bundle.bundleId ?? bundle.id ?? '—';
  const itemType = bundle.itemType || 'Winter Essentials';
  const quantity = Number.isFinite(Number(bundle.quantity))
    ? Number(bundle.quantity)
    : bundle.quantity ?? '—';
  const pickupZone = bundle.pickupZone || 'Unspecified zone';

  const handleCopyId = async () => {
    if (!bundleId || bundleId === '—') return;
    try {
      await navigator.clipboard.writeText(String(bundleId));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable in non-HTTPS/restricted contexts
    }
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
      className={`animate-card-reveal relative flex h-full flex-col overflow-hidden rounded-2xl p-5 ${
        isAvailable ? 'glass-card' : 'glass-card glass-card-claimed'
      }`}
    >
      {/* Subtle metallic top sheen accent */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] ${
          isAvailable
            ? 'bg-gradient-to-r from-transparent via-[#7091E6]/65 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#ADBBDA]/50 to-transparent'
        }`}
      />

      {/* Top row: Bundle ID & Status Pill */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleCopyId}
          title="Copy bundle ID"
          className="focus-ring group inline-flex max-w-[65%] items-center gap-1.5 rounded-lg border border-[#ADBBDA]/55 bg-white/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#6A7AA8] transition hover:border-[#7091E6]/50 hover:text-[#3D52A0] cursor-pointer"
        >
          <span className="truncate font-mono">{bundleId}</span>
          {copied ? (
            <Check className="h-3 w-3 shrink-0 text-[#3D52A0]" strokeWidth={2.3} />
          ) : (
            <Copy
              className="h-3 w-3 shrink-0 opacity-60 transition group-hover:opacity-100"
              strokeWidth={1.9}
            />
          )}
        </button>

        {isAvailable ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#7091E6]/45 bg-[#3D52A0]/[0.08] px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#3D52A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7091E6] shadow-[0_0_0_2.5px_rgba(112,145,230,0.22)]" />
            AVAILABLE
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#ADBBDA]/65 bg-[#8697C4]/14 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#7A8AB5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8697C4]" />
            CLAIMED
          </span>
        )}
      </div>

      {/* Main content */}
      <div className="mt-4 flex-1">
        <h2
          className={`font-display text-lg font-semibold leading-snug tracking-[-0.02em] ${
            isAvailable ? 'text-[#2D3E78]' : 'text-[#5C6D9B]'
          }`}
        >
          {itemType}
        </h2>

        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#ADBBDA]/40 bg-white/45 px-3 py-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#7585B2]">
              <Package className="h-3.5 w-3.5 text-[#8697C4]" strokeWidth={1.9} />
              Quantity
            </span>
            <span
              className={`font-display text-sm font-semibold tabular-nums ${
                isAvailable ? 'text-[#3D52A0]' : 'text-[#6A7AA8]'
              }`}
            >
              {quantity}{' '}
              <span className="text-xs font-medium text-[#8697C4]">
                {Number(quantity) === 1 ? 'unit' : 'units'}
              </span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#ADBBDA]/40 bg-white/45 px-3 py-2">
            <span className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-[#7585B2]">
              <MapPin className="h-3.5 w-3.5 text-[#8697C4]" strokeWidth={1.9} />
              Pickup Zone
            </span>
            <span
              className={`truncate text-right text-sm font-medium ${
                isAvailable ? 'text-[#3D52A0]' : 'text-[#6A7AA8]'
              }`}
              title={pickupZone}
            >
              {pickupZone}
            </span>
          </div>
        </div>
      </div>

      {/* Footer divider & Action */}
      <div className="mt-5 border-t border-[#ADBBDA]/40 pt-4">
        {isAvailable ? (
          <button
            type="button"
            onClick={() => onClaim(bundleId)}
            disabled={isClaiming}
            className="btn-primary-metallic focus-ring inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold tracking-[-0.01em] cursor-pointer"
          >
            {isClaiming ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.2} />
                <span>Claiming…</span>
              </>
            ) : (
              <span>Claim Bundle</span>
            )}
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#ADBBDA]/50 bg-[#EDE8F5]/55 text-sm font-medium text-[#8697C4] cursor-not-allowed"
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>Claimed</span>
          </button>
        )}
      </div>
    </article>
  );
}
