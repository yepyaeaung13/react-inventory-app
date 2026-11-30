import type { Product } from '../types'
import { CATEGORY_COLORS, getStockStatus, STATUS_VARIANTS } from '../utils'
import { PencilIcon, Trash2Icon } from './Icons'
import type { ProductCardHandlers } from './ProductCard'
import SpecCallout from './SpecCallout'

interface ProductTableViewProps extends ProductCardHandlers {
  products: Product[]
  inspectSpecs: boolean
}

/** Dense accessible table alternative to the card grid. */
export default function ProductTableView({
  products,
  inspectSpecs,
  onAdjustStock,
  onEdit,
  onDelete
}: ProductTableViewProps) {
  return (
    <section
      aria-label="Product Catalog Table"
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 ${
        inspectSpecs ? 'ring-2 ring-dashed ring-indigo-500/70' : ''
      }`}
    >
      <SpecCallout
        enabled={inspectSpecs}
        name="<ProductTableView />"
        detail="Sticky header + overflow-x-auto + zebra rows"
      />
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 border-b border-slate-200 bg-stone-50/95 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/90 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-5 py-3.5">SKU</th>
              <th scope="col" className="px-5 py-3.5">Product Name</th>
              <th scope="col" className="px-5 py-3.5">Category</th>
              <th scope="col" className="px-5 py-3.5 text-right">Unit Price</th>
              <th scope="col" className="px-5 py-3.5 text-center">Stock Level</th>
              <th scope="col" className="px-5 py-3.5">Status</th>
              <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {products.map((product) => {
              const status = getStockStatus(
                product.stock,
                product.reorderThreshold
              )
              const variant = STATUS_VARIANTS[status]

              return (
                <tr
                  key={product.id}
                  className="even:bg-stone-50/40 hover:bg-indigo-50/40 transition-colors dark:even:bg-slate-800/25 dark:hover:bg-slate-800/60"
                >
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {product.sku}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                    {product.name}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium ${
                        CATEGORY_COLORS[product.category] ||
                        'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {product.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAdjustStock(product.id, -1)}
                        disabled={product.stock === 0}
                        aria-label={`Decrease stock for ${product.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold">
                        {product.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdjustStock(product.id, 1)}
                        aria-label={`Increase stock for ${product.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${variant.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${variant.dotClass}`} />
                      {variant.label}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        aria-label={`Edit ${product.name}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/70 dark:hover:text-indigo-400"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(product.id)}
                        aria-label={`Delete ${product.name}`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/70 dark:hover:text-rose-400"
                      >
                        <Trash2Icon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
