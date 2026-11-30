import type {
  Category,
  CategoryFilter,
  KpiMetrics,
  Product,
  StatusFilter,
  SortBy,
  StockStatus
} from './types'

/** Pure helper: the single source of truth for stock status everywhere in the UI. */
export function getStockStatus(stock: number, threshold = 10): StockStatus {
  if (stock <= 0) return 'out-of-stock'
  if (stock <= threshold) return 'low-stock'
  return 'in-stock'
}

interface StatusVariant {
  label: string
  badgeClass: string
  barClass: string
  dotClass: string
}

/** CVA-style variant maps — Tailwind utility strings are data, not inline styles. */
export const STATUS_VARIANTS: Record<StockStatus, StatusVariant> = {
  'in-stock': {
    label: 'In Stock',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30',
    barClass: 'bg-emerald-500 dark:bg-emerald-400',
    dotClass: 'bg-emerald-500'
  },
  'low-stock': {
    label: 'Low Stock',
    badgeClass:
      'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/25 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-400/30',
    barClass: 'bg-amber-500 dark:bg-amber-400',
    dotClass: 'bg-amber-500'
  },
  'out-of-stock': {
    label: 'Out of Stock',
    badgeClass:
      'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-400/30',
    barClass: 'bg-rose-500 dark:bg-rose-400',
    dotClass: 'bg-rose-500'
  }
}

export const CATEGORY_COLORS: Record<Category, string> = {
  Electronics: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  Workspace: 'bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300',
  Apparel: 'bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
  Accessories: 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
}

/** Derived metrics — the container recomputes these only when products change. */
export function calculateKpis(products: Product[]): KpiMetrics {
  const totalValue = products.reduce(
    (sum, item) => sum + item.price * item.stock,
    0
  )

  return {
    totalSkus: products.length,
    totalValue,
    lowStockCount: products.filter(
      (item) => getStockStatus(item.stock, item.reorderThreshold) === 'low-stock'
    ).length,
    outOfStockCount: products.filter(
      (item) => getStockStatus(item.stock, item.reorderThreshold) === 'out-of-stock'
    ).length
  }
}

interface ProductQuery {
  searchQuery: string
  selectedCategory: CategoryFilter
  statusFilter: StatusFilter
  sortBy: SortBy
}

/** Pure filter + sort pipeline, easy for students to unit test. */
export function filterAndSortProducts(
  products: Product[],
  { searchQuery, selectedCategory, statusFilter, sortBy }: ProductQuery
): Product[] {
  const needle = searchQuery.toLowerCase().trim()

  return products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(needle) ||
        product.sku.toLowerCase().includes(needle)

      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory

      const currentStatus = getStockStatus(product.stock, product.reorderThreshold)
      const matchesStatus =
        statusFilter === 'all' || currentStatus === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'stock-asc':
          return a.stock - b.stock
        default:
          return 0
      }
    })
}
