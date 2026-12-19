import { Plus, RefreshCw } from 'lucide-react';

function BrandMark() {
  return (
    <div
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ADBBDA]/75 bg-gradient-to-br from-white/90 via-[#EDE8F5]/80 to-[#ADBBDA]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_-10px_rgba(61,82,160,0.28)]"
      aria-hidden="true"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Minimal layered folded winter blanket emblem */}
        <path
          d="M4.5 15.25C4.5 13.87 5.62 12.75 7 12.75H17C18.38 12.75 19.5 13.87 19.5 15.25V16.25C19.5 17.63 18.38 18.75 17 18.75H7C5.62 18.75 4.5 17.63 4.5 16.25V15.25Z"
          fill="url(#blanketBottom)"
        />
        <path
          d="M4.5 10.5C4.5 9.12 5.62 8 7 8H17C18.38 8 19.5 9.12 19.5 10.5V11.25C19.5 12.08 18.83 12.75 18 12.75H6C5.17 12.75 4.5 12.08 4.5 11.25V10.5Z"
          fill="url(#blanketTop)"
        />
        <circle cx="16.5" cy="5.25" r="1.5" fill="#7091E6" />
        <path
          d="M7.5 10.5H13.5"
          stroke="white"
          strokeOpacity="0.65"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="blanketTop"
            x1="4.5"
            y1="8"
            x2="19.5"
            y2="12.75"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3D52A0" />
            <stop offset="1" stopColor="#7091E6" />
          </linearGradient>
          <linearGradient
            id="blanketBottom"
            x1="4.5"
            y1="12.75"
            x2="19.5"
            y2="18.75"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7091E6" />
            <stop offset="1" stopColor="#8697C4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function Header({
  onRefresh,
  onAddBundle,
  isRefreshing,
  lastSyncedLabel,
}) {
  return (
    <header className="glass-surface rounded-2xl px-5 py-4 sm:px-6 sm:py-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <BrandMark />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-xl font-bold tracking-[-0.025em] text-[#3D52A0] sm:text-[22px]">
                BlanketRun
              </h1>
              <span className="hidden rounded-full border border-[#ADBBDA]/70 bg-white/55 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#8697C4] sm:inline-flex">
                Winter Drive
              </span>
            </div>
            <p className="mt-0.5 text-sm text-[#5F6F9E]">
              Coordinating warmth bundles across active pickup zones.
              {lastSyncedLabel && (
                <span className="hidden text-[#8697C4] md:inline">
                  {' '}
                  · Synced {lastSyncedLabel}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="btn-glass focus-ring inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-medium cursor-pointer"
            aria-label="Refresh donation bundles"
          >
            <RefreshCw
              className={`h-4 w-4 text-[#3D52A0] transition-transform ${
                isRefreshing ? 'animate-spin' : ''
              }`}
              strokeWidth={1.9}
            />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={onAddBundle}
            className="btn-primary-metallic focus-ring inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold tracking-[-0.01em] cursor-pointer"
          >
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            <span>Add Bundle</span>
          </button>
        </div>
      </div>
    </header>
  );
}
