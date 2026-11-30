import type { Category, CategoryFilter, Product } from './types'

/** Filter pills shown in the toolbar ('All' is a filter, not a real category). */
export const CATEGORIES: readonly CategoryFilter[] = [
  'All',
  'Electronics',
  'Apparel',
  'Accessories',
  'Workspace'
]

/** Categories offered in the add/edit form (no 'All' option). */
export const FORM_CATEGORIES: readonly Category[] = [
  'Electronics',
  'Apparel',
  'Accessories',
  'Workspace'
]

/** Seed catalog. In a real app this would come from an API. */
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'ELC-1042',
    name: 'Keychron Q1 Pro Mechanical Keyboard',
    category: 'Electronics',
    price: 199.0,
    stock: 24,
    reorderThreshold: 10
  },
  {
    id: 'prod-2',
    sku: 'WKS-2089',
    name: 'Ergonomic Aluminum Laptop Stand',
    category: 'Workspace',
    price: 64.5,
    stock: 7,
    reorderThreshold: 10
  },
  {
    id: 'prod-3',
    sku: 'APR-3015',
    name: 'Heavyweight Tech Fleece Hoodie',
    category: 'Apparel',
    price: 88.0,
    stock: 0,
    reorderThreshold: 8
  },
  {
    id: 'prod-4',
    sku: 'ACC-4091',
    name: 'Braided Thunderbolt 4 Pro Cable (2m)',
    category: 'Accessories',
    price: 39.99,
    stock: 42,
    reorderThreshold: 15
  },
  {
    id: 'prod-5',
    sku: 'ELC-1108',
    name: 'UltraSharp 27" 4K USB-C Hub Monitor',
    category: 'Electronics',
    price: 549.0,
    stock: 4,
    reorderThreshold: 6
  },
  {
    id: 'prod-6',
    sku: 'WKS-2150',
    name: 'Wool Felt & Leather Desk Mat (Large)',
    category: 'Workspace',
    price: 45.0,
    stock: 19,
    reorderThreshold: 10
  },
  {
    id: 'prod-7',
    sku: 'ACC-4122',
    name: 'MagSafe Modular Everyday Tech Pouch',
    category: 'Accessories',
    price: 58.0,
    stock: 0,
    reorderThreshold: 10
  },
  {
    id: 'prod-8',
    sku: 'APR-3099',
    name: 'Merino Wool Minimalist Crewneck Tee',
    category: 'Apparel',
    price: 52.0,
    stock: 9,
    reorderThreshold: 12
  },
  {
    id: 'prod-9',
    sku: 'ELC-1190',
    name: 'MX Master 3S Wireless Performance Mouse',
    category: 'Electronics',
    price: 99.99,
    stock: 31,
    reorderThreshold: 10
  }
]
