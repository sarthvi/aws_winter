import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    container:
      'border-[#7091E6]/50 bg-white/82 text-[#2D3E78] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(61,82,160,0.24)]',
    iconWrap: 'bg-[#3D52A0]/10 text-[#3D52A0] border-[#7091E6]/35',
    Icon: CheckCircle2,
  },
  conflict: {
    container:
      'border-[#8697C4]/70 bg-[#FBF9FE]/90 text-[#3D4B7A] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(61,82,160,0.22)]',
    iconWrap: 'bg-[#8697C4]/18 text-[#3D52A0] border-[#8697C4]/45',
    Icon: AlertCircle,
  },
  error: {
    container:
      'border-[#A2748C]/45 bg-[#FCF8FA]/92 text-[#64314C] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(100,49,76,0.18)]',
    iconWrap: 'bg-[#A2748C]/12 text-[#7A3F5D] border-[#A2748C]/35',
    Icon: AlertCircle,
  },
  info: {
    container:
      'border-[#ADBBDA]/70 bg-white/82 text-[#3D52A0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-12px_rgba(61,82,160,0.2)]',
    iconWrap: 'bg-[#EDE8F5] text-[#3D52A0] border-[#ADBBDA]/65',
    Icon: Info,
  },
};

export default function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const variant = VARIANT_STYLES[toast.variant] || VARIANT_STYLES.info;
        const Icon = variant.Icon;

        return (
          <div
            key={toast.id}
            role={toast.variant === 'error' || toast.variant === 'conflict' ? 'alert' : 'status'}
            className={`animate-toast-in pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-xl ${variant.container}`}
          >
            <div
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${variant.iconWrap}`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
            </div>

            <div className="min-w-0 flex-1">
              {toast.title && (
                <p className="font-display text-sm font-semibold leading-tight">
                  {toast.title}
                </p>
              )}
              <p className={`text-xs leading-relaxed opacity-85 ${toast.title ? 'mt-0.5' : ''}`}>
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 opacity-55 transition hover:bg-[#ADBBDA]/20 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
