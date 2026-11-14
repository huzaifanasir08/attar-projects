import React from 'react';

export default function SkeletonCard({ type = "project", count = 3 }) {
  const items = Array.from({ length: count });

  if (type === "project") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {items.map((_, idx) => (
          <div
            key={idx}
            className="glass-panel rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col p-0 relative"
          >
            {/* Shimmer overlay */}
            <div className="relative h-48 bg-slate-900/90 overflow-hidden">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />
              <div className="absolute top-3 right-3 w-20 h-5 rounded-full bg-slate-800/90 animate-pulse" />
            </div>

            <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="h-5 w-3/4 bg-slate-800 rounded-lg animate-pulse" />
                <div className="h-3 w-full bg-slate-800/70 rounded animate-pulse" />
                <div className="h-3 w-5/6 bg-slate-800/70 rounded animate-pulse" />

                {/* Metrics skeleton */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-navy-900/80 border border-slate-800/60 mt-3">
                  <div className="space-y-1">
                    <div className="h-4 w-12 bg-slate-800 rounded animate-pulse" />
                    <div className="h-2 w-16 bg-slate-800/60 rounded animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-4 w-12 bg-slate-800 rounded animate-pulse" />
                    <div className="h-2 w-16 bg-slate-800/60 rounded animate-pulse" />
                  </div>
                </div>

                {/* Tags skeleton */}
                <div className="flex gap-1.5 pt-1">
                  <div className="h-4 w-12 bg-slate-800 rounded-full animate-pulse" />
                  <div className="h-4 w-14 bg-slate-800 rounded-full animate-pulse" />
                  <div className="h-4 w-10 bg-slate-800 rounded-full animate-pulse" />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex justify-between items-center">
                <div className="h-3 w-24 bg-slate-800 rounded animate-pulse" />
                <div className="h-3 w-4 bg-slate-800 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Service Skeleton
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {items.map((_, idx) => (
        <div
          key={idx}
          className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800/80 relative flex flex-col justify-between overflow-hidden"
        >
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 rounded-xl bg-slate-800 animate-pulse" />
              <div className="w-16 h-4 rounded-full bg-slate-800/80 animate-pulse" />
            </div>
            <div className="h-6 w-3/4 bg-slate-800 rounded-lg animate-pulse" />
            <div className="space-y-2">
              <div className="h-3 w-full bg-slate-800/70 rounded animate-pulse" />
              <div className="h-3 w-5/6 bg-slate-800/70 rounded animate-pulse" />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="h-3 w-2/3 bg-slate-800/60 rounded animate-pulse" />
              <div className="h-3 w-3/4 bg-slate-800/60 rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-slate-800/60 rounded animate-pulse" />
            </div>
          </div>
          <div className="pt-4 border-t border-slate-800/80 mt-6 flex justify-between">
            <div className="h-3 w-20 bg-slate-800 rounded animate-pulse" />
            <div className="h-3 w-16 bg-slate-800 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

