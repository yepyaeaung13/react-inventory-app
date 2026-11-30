import { RotateCcwIcon, SearchIcon } from './Icons'

/** Shown when the filter/search pipeline returns zero products. */
export default function EmptyState({
  onResetFilters
}: {
  onResetFilters: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        <SearchIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
        No matching products found
      </h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        Try adjusting your search query, category pill, or stock status filter to see
        available items.
      </p>
      <button
        type="button"
        onClick={onResetFilters}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
      >
        <RotateCcwIcon className="h-4 w-4" />
        Reset Filters
      </button>
    </div>
  )
}
