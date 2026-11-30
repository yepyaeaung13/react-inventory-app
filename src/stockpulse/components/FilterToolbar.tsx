import { CATEGORIES } from '../data'
import type { CategoryFilter, SortBy, StatusFilter, ViewMode } from '../types'
import {
  ArrowUpDownIcon,
  ChevronDownIcon,
  LayoutGridIcon,
  ListIcon,
  RotateCcwIcon
} from './Icons'
import SpecCallout from './SpecCallout'

interface FilterToolbarProps {
  resultCount: number
  totalCount: number
  selectedCategory: CategoryFilter
  onCategoryChange: (category: CategoryFilter) => void
  statusFilter: StatusFilter
  onStatusChange: (status: StatusFilter) => void
  sortBy: SortBy
  onSortChange: (sort: SortBy) => void
  viewMode: ViewMode
  onViewChange: (mode: ViewMode) => void
  hasActiveFilters: boolean
  onResetFilters: () => void
  inspectSpecs: boolean
}

/** Controlled category / status / sort / view controls plus a results counter. */
export default function FilterToolbar({
  resultCount,
  totalCount,
  selectedCategory,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
  hasActiveFilters,
  onResetFilters,
  inspectSpecs
}: FilterToolbarProps) {
  return (
    <section
      aria-label="Filter and View Controls"
      className={`relative rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 ${
        inspectSpecs ? 'ring-2 ring-dashed ring-indigo-500/70' : ''
      }`}
    >
      <SpecCallout
        enabled={inspectSpecs}
        name="<FilterToolbar />"
        detail="Controlled state: category, statusFilter, sortBy, viewMode"
      />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category filter pills */}
        <div
          role="tablist"
          aria-label="Product Categories"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-indigo-600 dark:text-white'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200/70 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Status filter, sort dropdown and view switcher */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative inline-flex items-center">
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
              aria-label="Filter by stock status"
              className="select-field py-2 pl-3 pr-9"
            >
              <option value="all">All Statuses</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
          </div>

          <div className="relative flex items-center">
            <ArrowUpDownIcon className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortBy)}
              aria-label="Sort products"
              className="select-field py-2 pl-8 pr-9"
            >
              <option value="name-asc">Name: A – Z</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Stock: Low to High</option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
          </div>

          <div
            role="group"
            aria-label="View mode switcher"
            className="inline-flex rounded-xl border border-slate-200 bg-stone-100 p-1 dark:border-slate-700 dark:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => onViewChange('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <LayoutGridIcon className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => onViewChange('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <ListIcon className="h-3.5 w-3.5" />
              <span>Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results counter */}
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>
          Showing <strong className="text-slate-800 dark:text-slate-200">{resultCount}</strong> of{' '}
          <strong className="text-slate-800 dark:text-slate-200">{totalCount}</strong> products
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            <RotateCcwIcon className="h-3 w-3" />
            Reset all filters
          </button>
        )}
      </div>
    </section>
  )
}
