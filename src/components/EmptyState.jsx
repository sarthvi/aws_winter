import { Inbox, Plus, RotateCcw } from 'lucide-react';

export default function EmptyState({ filter, onAddBundle, onResetFilter }) {
  const isFiltered = filter !== 'ALL';

  return (
    <div className="glass-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ADBBDA]/65 bg-gradient-to-br from-white/90 to-[#EDE8F5]/80 text-[#8697C4] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-10px_rgba(61,82,160,0.2)]">
        <Inbox className="h-5 w-5" strokeWidth={1.8} />
      </div>

      <h3 className="font-display mt-4 text-lg font-semibold tracking-[-0.02em] text-[#3D52A0]">
        {isFiltered ? `No ${filter.toLowerCase()} bundles` : 'No donation bundles yet'}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-[#6E7FAD]">
        {isFiltered
          ? 'Switch back to all bundles or add a fresh winter bundle to this pickup list.'
          : 'Add your first winter bundle to start coordinating pickups across active zones.'}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {isFiltered && (
          <button
            type="button"
            onClick={onResetFilter}
            className="btn-glass focus-ring inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
            <span>Show all bundles</span>
          </button>
        )}
        <button
          type="button"
          onClick={onAddBundle}
          className="btn-primary-metallic focus-ring inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold cursor-pointer"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>Add Bundle</span>
        </button>
      </div>
    </div>
  );
}
