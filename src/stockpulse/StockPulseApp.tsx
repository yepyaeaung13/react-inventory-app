import { useMemo, useState } from 'react'
import { INITIAL_PRODUCTS } from './data'
import type {
  CategoryFilter,
  Product,
  ProductInput,
  SortBy,
  StatusFilter,
  ViewMode
} from './types'
import { calculateKpis, filterAndSortProducts } from './utils'
import AppHeader from './components/AppHeader'
import DeleteConfirmDialog from './components/DeleteConfirmDialog'
import EmptyState from './components/EmptyState'
import FilterToolbar from './components/FilterToolbar'
import InstructorSpecBanner from './components/InstructorSpecBanner'
import KpiSummaryStrip from './components/KpiSummaryStrip'
import ProductFormModal from './components/ProductFormModal'
import ProductGridView from './components/ProductGridView'
import ProductTableView from './components/ProductTableView'
import Toast from './components/Toast'

/**
 * StockPulse container — the only component that owns inventory + UI state.
 * Everything below it is a presentational component driven by props.
 */
export default function StockPulseApp() {
  // Core inventory state
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)

  // Filter, search, sort & view state
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('name-asc')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  // UI & classroom teaching state
  const [darkMode, setDarkMode] = useState(false)
  const [inspectSpecs, setInspectSpecs] = useState(false)

  // Modal & delete confirmation state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 3000)
  }

  // Derived state: KPI metrics (recomputed only when products change)
  const kpiMetrics = useMemo(() => calculateKpis(products), [products])

  // Derived state: filtered & sorted products
  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        searchQuery,
        selectedCategory,
        statusFilter,
        sortBy
      }),
    [products, searchQuery, selectedCategory, statusFilter, sortBy]
  )

  // Inventory CRUD handlers
  const handleAdjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: Math.max(0, item.stock + delta) }
          : item
      )
    )
  }

  const handleOpenAddModal = () => {
    setEditingProduct(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleSaveProduct = (formData: ProductInput) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id ? { ...item, ...formData } : item
        )
      )
      showToast(`Updated "${formData.name}"`)
    } else {
      const newProduct: Product = { ...formData, id: `prod-${Date.now()}` }
      setProducts((prev) => [newProduct, ...prev])
      showToast(`Added "${formData.name}" to catalog`)
    }
    setIsModalOpen(false)
    setEditingProduct(null)
  }

  const handleConfirmDelete = (id: string) => {
    const target = products.find((p) => p.id === id)
    setProducts((prev) => prev.filter((item) => item.id !== id))
    setDeleteConfirmId(null)
    if (target) {
      showToast(`Removed "${target.name}"`)
    }
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setStatusFilter('all')
    setSortBy('name-asc')
  }

  const hasActiveFilters =
    searchQuery !== '' || selectedCategory !== 'All' || statusFilter !== 'all'

  const pendingDelete = products.find((p) => p.id === deleteConfirmId)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-stone-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
        <AppHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
          inspectSpecs={inspectSpecs}
          onToggleInspectSpecs={() => setInspectSpecs((prev) => !prev)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onAddProduct={handleOpenAddModal}
        />

        {inspectSpecs && <InstructorSpecBanner darkMode={darkMode} />}

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
          <KpiSummaryStrip metrics={kpiMetrics} inspectSpecs={inspectSpecs} />

          <FilterToolbar
            resultCount={filteredProducts.length}
            totalCount={products.length}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewChange={setViewMode}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            inspectSpecs={inspectSpecs}
          />

          {filteredProducts.length === 0 ? (
            <EmptyState onResetFilters={handleResetFilters} />
          ) : viewMode === 'grid' ? (
            <ProductGridView
              products={filteredProducts}
              inspectSpecs={inspectSpecs}
              onAdjustStock={handleAdjustStock}
              onEdit={handleOpenEditModal}
              onDelete={setDeleteConfirmId}
            />
          ) : (
            <ProductTableView
              products={filteredProducts}
              inspectSpecs={inspectSpecs}
              onAdjustStock={handleAdjustStock}
              onEdit={handleOpenEditModal}
              onDelete={setDeleteConfirmId}
            />
          )}
        </main>

        {isModalOpen && (
          <ProductFormModal
            initialProduct={editingProduct}
            onClose={() => {
              setIsModalOpen(false)
              setEditingProduct(null)
            }}
            onSave={handleSaveProduct}
          />
        )}

        {pendingDelete && (
          <DeleteConfirmDialog
            productName={pendingDelete.name}
            onCancel={() => setDeleteConfirmId(null)}
            onConfirm={() => handleConfirmDelete(pendingDelete.id)}
          />
        )}

        {toastMessage && <Toast message={toastMessage} />}
      </div>
    </div>
  )
}
