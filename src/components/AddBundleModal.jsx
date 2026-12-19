import { useEffect, useRef, useState } from 'react';
import { Loader2, MapPin, Package, Plus, Tag, X } from 'lucide-react';

const ITEM_SUGGESTIONS = [
  'Thermal Blankets',
  'Wool Sweaters',
  'Winter Coats',
  'Sleeping Bags',
];

export default function AddBundleModal({ isOpen, onClose, onSubmit, isSubmitting }) {
  const [itemType, setItemType] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [pickupZone, setPickupZone] = useState('');
  const [validationError, setValidationError] = useState('');
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    setValidationError('');
    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedType = itemType.trim();
    const trimmedZone = pickupZone.trim();
    const numericQty = Number(quantity);

    if (!trimmedType) {
      setValidationError('Please enter an item type.');
      return;
    }
    if (!Number.isFinite(numericQty) || numericQty < 1 || !Number.isInteger(numericQty)) {
      setValidationError('Quantity must be a whole number of at least 1.');
      return;
    }
    if (!trimmedZone) {
      setValidationError('Please specify a pickup zone.');
      return;
    }

    setValidationError('');
    const ok = await onSubmit({
      itemType: trimmedType,
      quantity: numericQty,
      pickupZone: trimmedZone,
    });

    if (ok) {
      setItemType('');
      setQuantity('10');
      setPickupZone('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-stretch sm:justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-bundle-title"
    >
      {/* Frosted backdrop */}
      <div
        className="animate-fade-in fixed inset-0 bg-[#3D52A0]/18 backdrop-blur-[5px]"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
      />

      {/* Slide-over metallic drawer (bottom sheet on mobile) */}
      <div className="animate-drawer-in relative z-10 flex w-full max-w-md flex-col rounded-t-3xl border border-[#ADBBDA]/75 bg-gradient-to-b from-[#F9F7FD]/92 via-white/86 to-[#ECEEF8]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),-18px_0_52px_-20px_rgba(61,82,160,0.28)] backdrop-blur-xl sm:h-full sm:rounded-none sm:rounded-l-3xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-[#ADBBDA]/45 px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8697C4]">
              New Donation
            </p>
            <h2
              id="add-bundle-title"
              className="font-display mt-1 text-xl font-bold tracking-[-0.02em] text-[#3D52A0]"
            >
              Add Bundle
            </h2>
            <p className="mt-1 text-xs text-[#6979A8]">
              List a winter bundle so volunteers can claim it for pickup.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close drawer"
            className="focus-ring flex h-8 w-8 items-center justify-center rounded-xl border border-[#ADBBDA]/60 bg-white/65 text-[#6F7FAD] transition hover:border-[#7091E6]/60 hover:text-[#3D52A0] disabled:opacity-50 cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
          <div className="space-y-5">
            {/* Item Type */}
            <div>
              <label
                htmlFor="bundle-item-type"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#556696]"
              >
                <Tag className="h-3.5 w-3.5 text-[#8697C4]" strokeWidth={1.9} />
                Item Type
              </label>
              <input
                ref={firstInputRef}
                id="bundle-item-type"
                type="text"
                value={itemType}
                onChange={(e) => setItemType(e.target.value)}
                placeholder="e.g., Fleece Blankets"
                disabled={isSubmitting}
                className="focus-ring mt-2 h-11 w-full rounded-xl border border-[#ADBBDA]/75 bg-white/75 px-3.5 text-sm text-[#2D3E78] placeholder:text-[#98A6CB] shadow-[inset_0_1px_2px_rgba(61,82,160,0.05)] transition hover:border-[#8697C4]"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {ITEM_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setItemType(suggestion)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      itemType === suggestion
                        ? 'border-[#7091E6]/60 bg-[#3D52A0]/10 text-[#3D52A0]'
                        : 'border-[#ADBBDA]/55 bg-white/55 text-[#7585B2] hover:border-[#7091E6]/45 hover:text-[#3D52A0]'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label
                htmlFor="bundle-quantity"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#556696]"
              >
                <Package className="h-3.5 w-3.5 text-[#8697C4]" strokeWidth={1.9} />
                Quantity
              </label>
              <input
                id="bundle-quantity"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="10"
                disabled={isSubmitting}
                className="focus-ring mt-2 h-11 w-full rounded-xl border border-[#ADBBDA]/75 bg-white/75 px-3.5 text-sm tabular-nums text-[#2D3E78] placeholder:text-[#98A6CB] shadow-[inset_0_1px_2px_rgba(61,82,160,0.05)] transition hover:border-[#8697C4]"
              />
            </div>

            {/* Pickup Zone */}
            <div>
              <label
                htmlFor="bundle-pickup-zone"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#556696]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#8697C4]" strokeWidth={1.9} />
                Pickup Zone
              </label>
              <input
                id="bundle-pickup-zone"
                type="text"
                value={pickupZone}
                onChange={(e) => setPickupZone(e.target.value)}
                placeholder="e.g., North Station — Bay B"
                disabled={isSubmitting}
                className="focus-ring mt-2 h-11 w-full rounded-xl border border-[#ADBBDA]/75 bg-white/75 px-3.5 text-sm text-[#2D3E78] placeholder:text-[#98A6CB] shadow-[inset_0_1px_2px_rgba(61,82,160,0.05)] transition hover:border-[#8697C4]"
              />
            </div>

            {validationError && (
              <div
                role="alert"
                className="rounded-xl border border-[#8A5A75]/30 bg-[#F7EFF3]/85 px-3.5 py-2.5 text-xs font-medium text-[#7A3F5D]"
              >
                {validationError}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex items-center gap-2.5 border-t border-[#ADBBDA]/40 pt-5 sm:mt-auto">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="btn-glass focus-ring inline-flex h-11 flex-1 items-center justify-center rounded-xl text-sm font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary-metallic focus-ring inline-flex h-11 flex-[1.4] items-center justify-center gap-2 rounded-xl text-sm font-semibold cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.2} />
                  <span>Publishing…</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" strokeWidth={2.2} />
                  <span>Create Bundle</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
