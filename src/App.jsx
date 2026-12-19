import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, RefreshCw, X } from 'lucide-react';
import { ApiError, claimBundle, createBundle, fetchBundles } from './lib/api';
import SnowfallCanvas from './components/SnowfallCanvas';
import Header from './components/Header';
import SummaryStrip from './components/SummaryStrip';
import FilterBar from './components/FilterBar';
import BundleCard from './components/BundleCard';
import BundleSkeleton from './components/BundleSkeleton';
import AddBundleModal from './components/AddBundleModal';
import ToastStack from './components/ToastStack';
import EmptyState from './components/EmptyState';

function formatSyncTime(date) {
  if (!date) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [bundles, setBundles] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorBanner, setErrorBanner] = useState(null); // { message, variant: 'error' | 'conflict' }
  const [claimingIds, setClaimingIds] = useState(() => new Set());
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastCounter = useRef(0);
  const activeTimers = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = activeTimers.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      activeTimers.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    ({ title, message, variant = 'info', duration = 4200 }) => {
      toastCounter.current += 1;
      const id = `toast-${toastCounter.current}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, variant }]);

      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, duration);
      activeTimers.current.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = activeTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const loadBundles = useCallback(
    async ({ silent = false, signal, clearBanner = true } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsInitialLoading(true);
      }

      if (clearBanner) {
        setErrorBanner(null);
      }

      try {
        const data = await fetchBundles(signal);
        setBundles(data);
        setLastSyncedAt(new Date());
      } catch (err) {
        if (err.name === 'AbortError') return;
        const message =
          err instanceof ApiError
            ? err.message
            : 'Unable to reach the BlanketRun API. Please check your connection and try again.';
        setErrorBanner({ message, variant: 'error' });
      } finally {
        if (!signal?.aborted) {
          setIsInitialLoading(false);
          setIsRefreshing(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    loadBundles({ silent: false, signal: controller.signal });
    return () => controller.abort();
  }, [loadBundles]);

  const handleManualRefresh = useCallback(() => {
    loadBundles({ silent: bundles.length > 0 || !isInitialLoading });
  }, [bundles.length, isInitialLoading, loadBundles]);

  const handleCreateBundle = useCallback(
    async (payload) => {
      setIsSubmitting(true);
      try {
        const { status } = await createBundle(payload);
        if (status === 201 || (status >= 200 && status < 300)) {
          setIsAddOpen(false);
          pushToast({
            variant: 'success',
            title: 'Bundle added',
            message: `${payload.itemType} (${payload.quantity}) is now available in ${payload.pickupZone}.`,
          });
          await loadBundles({ silent: true });
          return true;
        }
        return false;
      } catch (err) {
        const message =
          err instanceof ApiError
            ? err.message
            : 'Could not create the donation bundle. Please try again.';
        setErrorBanner({ message, variant: 'error' });
        pushToast({
          variant: 'error',
          title: 'Creation failed',
          message,
        });
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [loadBundles, pushToast]
  );

  const handleClaimBundle = useCallback(
    async (bundleId) => {
      setClaimingIds((prev) => {
        const next = new Set(prev);
        next.add(bundleId);
        return next;
      });

      try {
        const { status } = await claimBundle(bundleId);
        if (status === 200 || (status >= 200 && status < 300)) {
          pushToast({
            variant: 'success',
            title: 'Bundle claimed',
            message: `Bundle ${bundleId} is reserved for pickup.`,
          });
          await loadBundles({ silent: true });
        }
      } catch (err) {
        if (err instanceof ApiError && err.status === 409) {
          const conflictMessage = 'Already claimed by someone else';
          setErrorBanner({ message: conflictMessage, variant: 'conflict' });
          pushToast({
            variant: 'conflict',
            title: 'Claim unavailable',
            message: `${conflictMessage} — syncing latest bundles.`,
            duration: 5000,
          });
          // Re-fetch immediately while keeping the calm conflict banner visible
          await loadBundles({ silent: true, clearBanner: false });
        } else {
          const message =
            err instanceof ApiError
              ? err.message
              : 'Could not claim this bundle. Please try again.';
          setErrorBanner({ message, variant: 'error' });
          pushToast({
            variant: 'error',
            title: 'Claim failed',
            message,
          });
        }
      } finally {
        setClaimingIds((prev) => {
          const next = new Set(prev);
          next.delete(bundleId);
          return next;
        });
      }
    },
    [loadBundles, pushToast]
  );

  const counts = useMemo(() => {
    let available = 0;
    let claimed = 0;
    for (const item of bundles) {
      const status = String(item.status || 'AVAILABLE').toUpperCase();
      if (status === 'CLAIMED') {
        claimed += 1;
      } else {
        available += 1;
      }
    }
    return {
      total: bundles.length,
      available,
      claimed,
    };
  }, [bundles]);

  const filteredBundles = useMemo(() => {
    const withStatus = bundles.map((item, idx) => ({
      item,
      idx,
      status: String(item.status || 'AVAILABLE').toUpperCase(),
    }));

    const matching = withStatus.filter(({ status }) => {
      if (filter === 'ALL') return true;
      if (filter === 'CLAIMED') return status === 'CLAIMED';
      return status !== 'CLAIMED';
    });

    // Keep AVAILABLE ahead of CLAIMED while preserving backend ordering inside each group
    matching.sort((a, b) => {
      const aClaimed = a.status === 'CLAIMED' ? 1 : 0;
      const bClaimed = b.status === 'CLAIMED' ? 1 : 0;
      if (aClaimed !== bClaimed) return aClaimed - bClaimed;
      return a.idx - b.idx;
    });

    return matching.map((entry) => entry.item);
  }, [bundles, filter]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Layered Metallic Chic Atmospheric Backdrop */}
      <div className="metallic-atmosphere" aria-hidden="true" />
      <div className="metallic-sheen" aria-hidden="true" />
      <div className="metallic-horizon" aria-hidden="true" />
      <div className="metallic-grain" aria-hidden="true" />

      {/* Whisper-subtle depth-of-field winter snowfall */}
      <SnowfallCanvas />

      {/* Main Content Shell */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Header
          onRefresh={handleManualRefresh}
          onAddBundle={() => setIsAddOpen(true)}
          isRefreshing={isRefreshing}
          lastSyncedLabel={formatSyncTime(lastSyncedAt)}
        />

        <main className="mt-6 flex-1 space-y-6">
          {/* Calm API / Conflict Banner */}
          {errorBanner && (
            <div
              role="alert"
              className={`animate-fade-in flex flex-col gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between ${
                errorBanner.variant === 'conflict'
                  ? 'border-[#8697C4]/70 bg-[#F8F6FC]/85 text-[#3D4D82] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-12px_rgba(61,82,160,0.16)]'
                  : 'border-[#A2748C]/45 bg-[#FCF7F9]/88 text-[#64314C] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-12px_rgba(100,49,76,0.14)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    errorBanner.variant === 'conflict'
                      ? 'text-[#3D52A0]'
                      : 'text-[#844566]'
                  }`}
                  strokeWidth={2}
                />
                <p className="text-sm font-medium leading-snug">
                  {errorBanner.message}
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => loadBundles({ silent: true, clearBanner: true })}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-current/20 bg-white/60 px-3 text-xs font-semibold transition hover:bg-white/90 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Sync now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setErrorBanner(null)}
                  aria-label="Dismiss banner"
                  className="rounded-lg p-1.5 opacity-65 transition hover:bg-white/60 hover:opacity-100 cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          )}

          {/* Summary Stat Strip */}
          <SummaryStrip
            total={counts.total}
            available={counts.available}
            claimed={counts.claimed}
            isLoading={isInitialLoading}
          />

          {/* Filter Bar */}
          <section aria-label="Donation bundles" className="space-y-4">
            <FilterBar
              filter={filter}
              onChange={setFilter}
              counts={counts}
              visibleCount={filteredBundles.length}
            />

            {/* Responsive Bundle Grid */}
            {isInitialLoading ? (
              <BundleSkeleton count={6} />
            ) : filteredBundles.length === 0 ? (
              <EmptyState
                filter={filter}
                onAddBundle={() => setIsAddOpen(true)}
                onResetFilter={() => setFilter('ALL')}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBundles.map((bundle, idx) => {
                  const id = bundle.bundleId ?? bundle.id ?? `bundle-${idx}`;
                  return (
                    <BundleCard
                      key={id}
                      bundle={bundle}
                      index={idx}
                      isClaiming={claimingIds.has(id)}
                      onClaim={handleClaimBundle}
                    />
                  );
                })}
              </div>
            )}
          </section>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#ADBBDA]/40 pt-5 text-xs text-[#7E8DB6] sm:flex-row">
          <p className="font-medium tracking-wide">
            BlanketRun · Winter Donation Tracker
          </p>
          <p className="text-[#8697C4]">
            Live serverless sync via AWS API Gateway &amp; DynamoDB
          </p>
        </footer>
      </div>

      {/* Add Bundle Slide-Over Drawer */}
      <AddBundleModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleCreateBundle}
        isSubmitting={isSubmitting}
      />

      {/* Frosted Toast Stack */}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
