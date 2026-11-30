import {
  LayersIcon,
  MoonIcon,
  PackageIcon,
  PlusIcon,
  SearchIcon,
  SunIcon,
  XIcon
} from './Icons'

interface AppHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onClearSearch: () => void
  inspectSpecs: boolean
  onToggleInspectSpecs: () => void
  darkMode: boolean
  onToggleDarkMode: () => void
  onAddProduct: () => void
}

/** Sticky top bar: branding, global search, teaching/theme toggles and the primary CTA. */
export default function AppHeader({
  searchQuery,
  onSearchChange,
  onClearSearch,
  inspectSpecs,
  onToggleInspectSpecs,
  darkMode,
  onToggleDarkMode,
  onAddProduct
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand logo & reference badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
                <PackageIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    StockPulse
                  </span>
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20 dark:bg-indigo-950/80 dark:text-indigo-300 dark:ring-indigo-400/30">
                    v1.0 Student Reference
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                  React + TypeScript + Tailwind CSS v4 Capstone Architecture
                </p>
              </div>
            </div>

            {/* Mobile dark toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label="Toggle dark mode"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {darkMode ? (
                  <SunIcon className="h-4 w-4 text-amber-400" />
                ) : (
                  <MoonIcon className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Search input & action controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
            <div className="relative flex-1 sm:w-64 lg:w-72">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search product or SKU..."
                aria-label="Search products by name or SKU"
                className="w-full rounded-xl border border-slate-200 bg-stone-50/80 py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-800"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Classroom teaching aid */}
            <button
              type="button"
              onClick={onToggleInspectSpecs}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-all ${
                inspectSpecs
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-600/25'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80'
              }`}
            >
              <LayersIcon className="h-4 w-4" />
              <span>{inspectSpecs ? 'Hide Specs' : 'Inspect Component Specs'}</span>
            </button>

            {/* Desktop dark toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark mode"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="hidden lg:inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {darkMode ? (
                <SunIcon className="h-4 w-4 text-amber-400" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </button>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={onAddProduct}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Add Product</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
