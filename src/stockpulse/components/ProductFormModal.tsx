import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FORM_CATEGORIES } from '../data'
import type { Category, FormErrors, Product, ProductInput } from '../types'
import { ChevronDownIcon, XIcon } from './Icons'

interface ProductFormModalProps {
  initialProduct?: Product | null
  onClose: () => void
  onSave: (data: ProductInput) => void
}

/** Controlled add/edit form with validation feedback and useRef focus management. */
export default function ProductFormModal({
  initialProduct,
  onClose,
  onSave
}: ProductFormModalProps) {
  const [name, setName] = useState(initialProduct?.name ?? '')
  const [sku, setSku] = useState(initialProduct?.sku ?? '')
  const [category, setCategory] = useState<Category>(
    initialProduct?.category ?? 'Electronics'
  )
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : ''
  )
  const [stock, setStock] = useState(
    initialProduct ? String(initialProduct.stock) : '15'
  )
  const [reorderThreshold, setReorderThreshold] = useState(
    initialProduct ? String(initialProduct.reorderThreshold) : '10'
  )
  const [errors, setErrors] = useState<FormErrors>({})

  // Focus the first input when the modal mounts.
  const nameInputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  const validateAndSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: FormErrors = {}

    if (!name.trim()) nextErrors.name = 'Product name is required.'
    if (!sku.trim()) nextErrors.sku = 'SKU code is required (e.g., ELC-1050).'

    const parsedPrice = parseFloat(price)
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      nextErrors.price = 'Enter a valid price greater than $0.'
    }

    const parsedStock = parseInt(stock, 10)
    if (isNaN(parsedStock) || parsedStock < 0) {
      nextErrors.stock = 'Stock must be 0 or greater.'
    }

    const parsedThreshold = parseInt(reorderThreshold, 10)
    if (isNaN(parsedThreshold) || parsedThreshold < 1) {
      nextErrors.reorderThreshold = 'Threshold must be at least 1.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      category,
      price: Number(parsedPrice.toFixed(2)),
      stock: parsedStock,
      reorderThreshold: parsedThreshold
    })
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
  const labelClass =
    'block text-sm font-medium text-slate-700 dark:text-slate-300'
  const errorClass = 'mt-1 text-xs text-rose-600 dark:text-rose-400'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Modal header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="product-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              {initialProduct ? 'Edit Product Details' : 'Add New Catalog Product'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Controlled form with TypeScript validation & focus management
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={validateAndSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="prod-name" className={labelClass}>
              Product Name
            </label>
            <input
              ref={nameInputRef}
              id="prod-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Studio Display Monitor Arm"
              className={inputClass}
            />
            {errors.name && <p className={errorClass}>{errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prod-sku" className={labelClass}>
                SKU Code
              </label>
              <input
                id="prod-sku"
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="e.g., WKS-2201"
                className={`${inputClass} font-mono uppercase`}
              />
              {errors.sku && <p className={errorClass}>{errors.sku}</p>}
            </div>

            <div>
              <label htmlFor="prod-category" className={labelClass}>
                Category
              </label>
              <div className="relative mt-1.5">
                <select
                  id="prod-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="select-field w-full py-2 pr-10 pl-3.5"
                >
                  {FORM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="prod-price" className={labelClass}>
                Unit Price ($)
              </label>
              <input
                id="prod-price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="49.99"
                className={inputClass}
              />
              {errors.price && <p className={errorClass}>{errors.price}</p>}
            </div>

            <div>
              <label htmlFor="prod-stock" className={labelClass}>
                Current Stock
              </label>
              <input
                id="prod-stock"
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className={inputClass}
              />
              {errors.stock && <p className={errorClass}>{errors.stock}</p>}
            </div>

            <div>
              <label htmlFor="prod-threshold" className={labelClass}>
                Low-Stock Alert
              </label>
              <input
                id="prod-threshold"
                type="number"
                min="1"
                value={reorderThreshold}
                onChange={(e) => setReorderThreshold(e.target.value)}
                className={inputClass}
              />
              {errors.reorderThreshold && (
                <p className={errorClass}>{errors.reorderThreshold}</p>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              {initialProduct ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
