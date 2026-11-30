import type { KpiMetrics } from '../types'
import { AlertTriangleIcon, BoxesIcon, DollarSignIcon, XCircleIcon } from './Icons'
import SpecCallout from './SpecCallout'

interface KpiSummaryStripProps {
  metrics: KpiMetrics
  inspectSpecs: boolean
}

const CARD_CLASS =
  'rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900'
const ICON_WRAPPER_CLASS =
  'flex h-9 w-9 items-center justify-center rounded-xl'
const VALUE_CLASS =
  'text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'
const LABEL_CLASS = 'text-sm font-medium text-slate-500 dark:text-slate-400'

/** Four summary cards driven entirely by the container's useMemo metrics. */
export default function KpiSummaryStrip({ metrics, inspectSpecs }: KpiSummaryStripProps) {
  return (
    <section
      aria-label="Inventory Summary Metrics"
      className={`relative rounded-2xl transition-all ${
        inspectSpecs ? 'ring-2 ring-dashed ring-indigo-500/70 p-2 -m-2' : ''
      }`}
    >
      <SpecCallout
        enabled={inspectSpecs}
        name="<KpiSummaryStrip />"
        detail="useMemo(() => reduce(products), [products])"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total SKUs */}
        <div className={CARD_CLASS}>
          <div className="flex items-center justify-between">
            <span className={LABEL_CLASS}>Total Catalog SKUs</span>
            <div className={`${ICON_WRAPPER_CLASS} bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400`}>
              <BoxesIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={VALUE_CLASS}>{metrics.totalSkus}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              active products
            </span>
          </div>
        </div>

        {/* Total inventory value */}
        <div className={CARD_CLASS}>
          <div className="flex items-center justify-between">
            <span className={LABEL_CLASS}>Total Inventory Value</span>
            <div className={`${ICON_WRAPPER_CLASS} bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400`}>
              <DollarSignIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={VALUE_CLASS}>
              $
              {metrics.totalValue.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              retail valuation
            </span>
          </div>
        </div>

        {/* Low stock */}
        <div className={CARD_CLASS}>
          <div className="flex items-center justify-between">
            <span className={LABEL_CLASS}>Low Stock Alerts</span>
            <div className={`${ICON_WRAPPER_CLASS} bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400`}>
              <AlertTriangleIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={VALUE_CLASS}>{metrics.lowStockCount}</span>
            <span className="text-xs text-amber-700 dark:text-amber-300">
              at or below threshold
            </span>
          </div>
        </div>

        {/* Out of stock */}
        <div className={CARD_CLASS}>
          <div className="flex items-center justify-between">
            <span className={LABEL_CLASS}>Out of Stock Items</span>
            <div className={`${ICON_WRAPPER_CLASS} bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400`}>
              <XCircleIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={VALUE_CLASS}>{metrics.outOfStockCount}</span>
            <span className="text-xs text-rose-600 dark:text-rose-400">
              requires restock
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
