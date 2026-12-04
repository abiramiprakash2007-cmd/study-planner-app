interface StudySummaryProps {
  totalCount: number;
  pendingCount: number;
  completedCount: number;
}

export function StudySummary({
  totalCount,
  pendingCount,
  completedCount,
}: StudySummaryProps) {
  const completionRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section
      aria-label="Task progress summary"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200">
        <div className="px-4 sm:px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Total Tasks</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {totalCount}
          </p>
        </div>

        <div className="px-4 sm:px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Pending</p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-700 tabular-nums">
            {pendingCount}
          </p>
        </div>

        <div className="px-4 sm:px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Completed</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-t border-slate-200 flex items-center gap-4">
        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-200"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <span className="text-xs font-medium text-slate-600 font-mono tabular-nums whitespace-nowrap shrink-0">
          {completedCount}/{totalCount} done ({completionRate}%)
        </span>
      </div>
    </section>
  );
}
