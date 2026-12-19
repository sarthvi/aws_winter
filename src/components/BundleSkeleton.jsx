export default function BundleSkeleton({ count = 6 }) {
  return (
    <div
      aria-label="Loading donation bundles"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="glass-surface flex flex-col rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <div className="skeleton-shimmer h-6 w-28 rounded-lg" />
            <div className="skeleton-shimmer h-6 w-20 rounded-full" />
          </div>

          <div className="skeleton-shimmer mt-5 h-6 w-3/4 rounded-lg" />

          <div className="mt-4 space-y-2.5">
            <div className="skeleton-shimmer h-9 w-full rounded-xl" />
            <div className="skeleton-shimmer h-9 w-full rounded-xl" />
          </div>

          <div className="mt-5 border-t border-[#ADBBDA]/35 pt-4">
            <div className="skeleton-shimmer h-10 w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
