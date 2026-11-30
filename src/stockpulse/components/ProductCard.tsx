import type { Product } from '../types'
import { CATEGORY_COLORS, getStockStatus, STATUS_VARIANTS } from '../utils'
import { PencilIcon, Trash2Icon } from './Icons'

export interface ProductCardHandlers {
  onAdjustStock: (id: string, delta: number) => void
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

interface ProductCardProps extends ProductCardHandlers {
  product: Product
}

/** One responsive catalog card: category, price, status bar and quick stock stepper. */
export default function ProductCard({
  product,
  onAdjustStock,
  onEdit,
  onDelete
}: ProductCardProps) {
  const status = getStockStatus(product.stock, product.reorderThreshold)
  const variant = STATUS_VARIANTS[status]
  const fillPercent = Math.min(
    100,
    Math.round(
      (product.stock / Math.max(product.reorderThreshold * 2.5, 25)) * 100
    )
  )

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40">
      <div>
        {/* Category pill & SKU */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium ${
              CATEGORY_COLORS[product.category] || 'bg-slate-100 text-slate-700'
            }`}
          >
            {product.category}
          </span>
          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
            {product.sku}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
          {product.name}
        </h3>

        {/* Price & status badge */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            ${product.price.toFixed(2)}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${variant.badgeClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${variant.dotClass}`} />
            {variant.label}
          </span>
        </div>

        {/* Stock level indicator */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Stock Level</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {product.stock}{' '}
              <span className="font-normal text-slate-400">
                / min {product.reorderThreshold}
              </span>
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${variant.barClass}`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick stock stepper & row actions */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-stone-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => onAdjustStock(product.id, -1)}
            disabled={product.stock === 0}
            aria-label={`Decrease stock for ${product.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold text-slate-600 hover:bg-white hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            −
          </button>
          <span className="w-8 text-center font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
            {product.stock}
          </span>
          <button
            type="button"
            onClick={() => onAdjustStock(product.id, 1)}
            aria-label={`Increase stock for ${product.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            +
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.name}`}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/70 dark:hover:text-indigo-400"
          >
            <PencilIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            aria-label={`Delete ${product.name}`}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/70 dark:hover:text-rose-400"
          >
            <Trash2Icon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
