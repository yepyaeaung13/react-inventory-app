import React, { useState, useMemo, useEffect, useRef } from 'react';

/**
 * ============================================================================
 * 0. INLINE SVG ICONS (Zero external forwardRef dependency)
 * ============================================================================
 */
function Icon({ children, className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const PackageIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M16.5 9.4 7.55 4.24" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.29 7 12 12 20.71 7" />
    <line x1="12" y1="22" x2="12" y2="12" />
  </Icon>
);

const SearchIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);

const PlusIcon = ({ className }) => (
  <Icon className={className}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Icon>
);

const SunIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Icon>
);

const MoonIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </Icon>
);

const LayoutGridIcon = ({ className }) => (
  <Icon className={className}>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </Icon>
);

const ListIcon = ({ className }) => (
  <Icon className={className}>
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </Icon>
);

const AlertTriangleIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Icon>
);

const DollarSignIcon = ({ className }) => (
  <Icon className={className}>
    <line x1="12" y1="2" x2="12" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </Icon>
);

const BoxesIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
    <path d="m7 16.5-4.74-2.85M7 16.5l5-3M7 16.5v5.17" />
    <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
    <path d="m17 16.5-5-3M17 16.5l4.74-2.85M17 16.5v5.17" />
    <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
    <path d="M12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8" />
  </Icon>
);

const XCircleIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </Icon>
);

const PencilIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="m15 5 4 4" />
  </Icon>
);

const Trash2Icon = ({ className }) => (
  <Icon className={className}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </Icon>
);

const XIcon = ({ className }) => (
  <Icon className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);

const Code2Icon = ({ className }) => (
  <Icon className={className}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </Icon>
);

const RotateCcwIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Icon>
);

const ArrowUpDownIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m21 16-4 4-4-4" />
    <path d="M17 20V4" />
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
  </Icon>
);

const CheckCircle2Icon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

const SparklesIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </Icon>
);

const LayersIcon = ({ className }) => (
  <Icon className={className}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Icon>
);

/**
 * ============================================================================
 * 1. TYPES & INITIAL MOCK DATA (Lesson 3.1 - TypeScript Data Modeling)
 * ============================================================================
 */
const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Accessories', 'Workspace'];
const FORM_CATEGORIES = ['Electronics', 'Apparel', 'Accessories', 'Workspace'];

const INITIAL_PRODUCTS = [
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
];

/**
 * ============================================================================
 * 2. HELPER UTILITIES & TAILWIND V4 VARIANT DICTIONARIES (Lesson 3.8 / 3.9)
 * ============================================================================
 */
function getStockStatus(stock, threshold = 10) {
  if (stock <= 0) return 'out-of-stock';
  if (stock <= threshold) return 'low-stock';
  return 'in-stock';
}

// CVA-style variant mapping for Tailwind CSS v4 styling
const STATUS_VARIANTS = {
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
};

const CATEGORY_COLORS = {
  Electronics:
    'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  Workspace:
    'bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300',
  Apparel:
    'bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
  Accessories:
    'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
};

/**
 * Teaching Aid Component: Highlights component boundaries & state ownership
 * when the instructor toggles "Inspect Component Specs".
 */
function SpecCallout({ enabled, name, detail, position = 'top-right' }) {
  if (!enabled) return null;

  const posClasses = {
    'top-right': '-top-2.5 right-3',
    'top-left': '-top-2.5 left-3',
    'bottom-right': '-bottom-2.5 right-3'
  };

  return (
    <div
      className={`pointer-events-none absolute ${posClasses[position]} z-20 flex items-center gap-1.5 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-mono font-medium text-white shadow-md ring-2 ring-white dark:ring-slate-900`}
    >
      <Code2Icon className="h-3 w-3 shrink-0" />
      <span>{name}</span>
      {detail && (
        <span className="hidden sm:inline text-indigo-200 border-l border-indigo-400/50 pl-1.5">
          {detail}
        </span>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * 3. MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  // Core Inventory State
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  // Filter, Search, Sort & View Mode State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // UI & Classroom Teaching States
  const [darkMode, setDarkMode] = useState(false);
  const [inspectSpecs, setInspectSpecs] = useState(false);

  // Modal & Delete Confirmation States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // ==========================================================================
  // DERIVED STATE: KPI METRICS (useMemo - Lesson 3.5)
  // ==========================================================================
  const kpiMetrics = useMemo(() => {
    const totalSkus = products.length;
    const totalValue = products.reduce(
      (sum, item) => sum + item.price * item.stock,
      0
    );
    const lowStockCount = products.filter(
      (item) => getStockStatus(item.stock, item.reorderThreshold) === 'low-stock'
    ).length;
    const outOfStockCount = products.filter(
      (item) => getStockStatus(item.stock, item.reorderThreshold) === 'out-of-stock'
    ).length;

    return { totalSkus, totalValue, lowStockCount, outOfStockCount };
  }, [products]);

  // ==========================================================================
  // DERIVED STATE: FILTERED & SORTED PRODUCTS (useMemo)
  // ==========================================================================
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
          product.sku.toLowerCase().includes(searchQuery.toLowerCase().trim());

        const matchesCategory =
          selectedCategory === 'All' || product.category === selectedCategory;

        const currentStatus = getStockStatus(
          product.stock,
          product.reorderThreshold
        );
        const matchesStatus =
          statusFilter === 'all' || currentStatus === statusFilter;

        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'name-asc':
            return a.name.localeCompare(b.name);
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'stock-asc':
            return a.stock - b.stock;
          default:
            return 0;
        }
      });
  }, [products, searchQuery, selectedCategory, statusFilter, sortBy]);

  // ==========================================================================
  // INVENTORY CRUD HANDLERS
  // ==========================================================================
  const handleAdjustStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: Math.max(0, item.stock + delta) }
          : item
      )
    );
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (formData) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id ? { ...item, ...formData } : item
        )
      );
      showToast(`Updated "${formData.name}"`);
    } else {
      const newProduct = {
        ...formData,
        id: `prod-${Date.now()}`
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`Added "${formData.name}" to catalog`);
    }
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleConfirmDelete = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setDeleteConfirmId(null);
    if (target) {
      showToast(`Removed "${target.name}"`);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setStatusFilter('all');
    setSortBy('name-asc');
  };

  const hasActiveFilters =
    searchQuery !== '' || selectedCategory !== 'All' || statusFilter !== 'all';

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-stone-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
        {/* ====================================================================
            1. TOP HEADER BAR
           ==================================================================== */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between">
              {/* Brand Logo & Reference Badge */}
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

                {/* Mobile Quick Dark Toggle */}
                <div className="flex items-center gap-2 lg:hidden">
                  <button
                    type="button"
                    onClick={() => setDarkMode((d) => !d)}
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

              {/* Search Input & Action Controls */}
              <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
                {/* Global Search */}
                <div className="relative flex-1 sm:w-64 lg:w-72">
                  <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search product or SKU..."
                    aria-label="Search products by name or SKU"
                    className="w-full rounded-xl border border-slate-200 bg-stone-50/80 py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Classroom Teaching Aid: Inspect Component Specs */}
                <button
                  type="button"
                  onClick={() => setInspectSpecs((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-all ${
                    inspectSpecs
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-600/25'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80'
                  }`}
                >
                  <LayersIcon className="h-4 w-4" />
                  <span>{inspectSpecs ? 'Hide Specs' : 'Inspect Component Specs'}</span>
                </button>

                {/* Desktop Dark Mode Toggle */}
                <button
                  type="button"
                  onClick={() => setDarkMode((d) => !d)}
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

                {/* Primary CTA: + Add Product */}
                <button
                  type="button"
                  onClick={handleOpenAddModal}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Add Product</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Instructor Spec Banner when Inspect Mode is active */}
        {inspectSpecs && (
          <div className="border-b border-indigo-200 bg-indigo-50/90 px-4 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-200">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-medium">
                <SparklesIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>
                  <strong>Instructor Architecture Mode Active:</strong> Purple badges highlight React state ownership,{' '}
                  <code className="rounded bg-indigo-100 px-1 py-0.5 font-mono dark:bg-indigo-900">
                    useMemo
                  </code>{' '}
                  derived metrics, and Tailwind CSS v4 component variants.
                </span>
              </div>
              <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
                Theme: {darkMode ? 'dark (slate-950 / slate-900)' : 'light (stone-50 / white)'}
              </span>
            </div>
          </div>
        )}

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
          {/* ==================================================================
              2. KPI SUMMARY STRIP (4 Cards powered by useMemo derived state)
             ================================================================== */}
          <section
            aria-label="Inventory Summary Metrics"
            className={`relative rounded-2xl transition-all ${
              inspectSpecs
                ? 'ring-2 ring-dashed ring-indigo-500/70 p-2 -m-2'
                : ''
            }`}
          >
            <SpecCallout
              enabled={inspectSpecs}
              name="<KpiSummaryStrip />"
              detail="useMemo(() => reduce(products), [products])"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {/* KPI 1: Total Catalog SKUs */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Total Catalog SKUs
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <BoxesIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {kpiMetrics.totalSkus}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    active products
                  </span>
                </div>
              </div>

              {/* KPI 2: Total Inventory Value */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Total Inventory Value
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                    <DollarSignIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    $
                    {kpiMetrics.totalValue.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </span>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    retail valuation
                  </span>
                </div>
              </div>

              {/* KPI 3: Low Stock Alerts */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Low Stock Alerts
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
                    <AlertTriangleIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {kpiMetrics.lowStockCount}
                  </span>
                  <span className="text-xs text-amber-700 dark:text-amber-300">
                    at or below threshold
                  </span>
                </div>
              </div>

              {/* KPI 4: Out of Stock Items */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Out of Stock Items
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400">
                    <XCircleIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {kpiMetrics.outOfStockCount}
                  </span>
                  <span className="text-xs text-rose-600 dark:text-rose-400">
                    requires restock
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================================
              3. FILTER, SORT & VIEW SWITCHER TOOLBAR
             ================================================================== */}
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
              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Product Categories"
                className="flex flex-wrap items-center gap-1.5"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-slate-900 text-white shadow-xs dark:bg-indigo-600 dark:text-white'
                          : 'bg-stone-100 text-slate-600 hover:bg-stone-200/70 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Status Filter, Sort Dropdown, View Switcher */}
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Stock Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by stock status"
                  className="rounded-xl border border-slate-200 bg-stone-50/70 px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="all">All Statuses</option>
                  <option value="in-stock">In Stock</option>
                  <option value="low-stock">Low Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>

                {/* Sort Selector */}
                <div className="relative flex items-center">
                  <ArrowUpDownIcon className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="rounded-xl border border-slate-200 bg-stone-50/70 py-2 pl-8 pr-3 text-sm text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <option value="name-asc">Name: A – Z</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="stock-asc">Stock: Low to High</option>
                  </select>
                </div>

                {/* Grid vs Table View Switcher */}
                <div
                  role="group"
                  aria-label="View mode switcher"
                  className="inline-flex rounded-xl border border-slate-200 bg-stone-100 p-1 dark:border-slate-700 dark:bg-slate-800"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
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
                    onClick={() => setViewMode('table')}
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

            {/* Results Counter Bar */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>
                Showing <strong className="text-slate-800 dark:text-slate-200">{filteredProducts.length}</strong> of{' '}
                <strong className="text-slate-800 dark:text-slate-200">{products.length}</strong> products
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  <RotateCcwIcon className="h-3 w-3" />
                  Reset all filters
                </button>
              )}
            </div>
          </section>

          {/* ==================================================================
              4. MAIN PRODUCT DISPLAY (GRID VIEW vs TABLE VIEW vs EMPTY STATE)
             ================================================================== */}
          {filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <SearchIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                No matching products found
              </h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                Try adjusting your search query, category pill, or stock status filter to see available items.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
              >
                <RotateCcwIcon className="h-4 w-4" />
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* ----------------------------------------------------------------
               GRID VIEW (Responsive CSS Grid)
               ---------------------------------------------------------------- */
            <section
              aria-label="Product Catalog Grid"
              className={`relative rounded-2xl ${
                inspectSpecs
                  ? 'ring-2 ring-dashed ring-indigo-500/70 p-2 -m-2'
                  : ''
              }`}
            >
              <SpecCallout
                enabled={inspectSpecs}
                name="<ProductGridView />"
                detail="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => {
                  const status = getStockStatus(
                    product.stock,
                    product.reorderThreshold
                  );
                  const variant = STATUS_VARIANTS[status];
                  const fillPercent = Math.min(
                    100,
                    Math.round((product.stock / Math.max(product.reorderThreshold * 2.5, 25)) * 100)
                  );

                  return (
                    <article
                      key={product.id}
                      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40"
                    >
                      <div>
                        {/* Card Top: Category Pill & SKU */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium ${
                              CATEGORY_COLORS[product.category] ||
                              'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {product.category}
                          </span>
                          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                            {product.sku}
                          </span>
                        </div>

                        {/* Product Title */}
                        <h3 className="mt-3 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                          {product.name}
                        </h3>

                        {/* Price & Status Variant Badge */}
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                            ${product.price.toFixed(2)}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${variant.badgeClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${variant.dotClass}`}
                            />
                            {variant.label}
                          </span>
                        </div>

                        {/* Stock Progress Indicator */}
                        <div className="mt-4">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500 dark:text-slate-400">
                              Stock Level
                            </span>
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

                      {/* Card Footer: Quick Stock Stepper & Edit/Delete */}
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                        {/* Quick +/- Stepper */}
                        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-stone-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
                          <button
                            type="button"
                            onClick={() => handleAdjustStock(product.id, -1)}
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
                            onClick={() => handleAdjustStock(product.id, 1)}
                            aria-label={`Increase stock for ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
                          >
                            +
                          </button>
                        </div>

                        {/* Edit & Delete Actions */}
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(product)}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/70 dark:hover:text-indigo-400"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/70 dark:hover:text-rose-400"
                          >
                            <Trash2Icon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : (
            /* ----------------------------------------------------------------
               TABLE VIEW (Dense Accessible Data Table with Sticky Header)
               ---------------------------------------------------------------- */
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
                      <th scope="col" className="px-5 py-3.5">
                        SKU
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Product Name
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Category
                      </th>
                      <th scope="col" className="px-5 py-3.5 text-right">
                        Unit Price
                      </th>
                      <th scope="col" className="px-5 py-3.5 text-center">
                        Stock Level
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Status
                      </th>
                      <th scope="col" className="px-5 py-3.5 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredProducts.map((product) => {
                      const status = getStockStatus(
                        product.stock,
                        product.reorderThreshold
                      );
                      const variant = STATUS_VARIANTS[status];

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
                                onClick={() => handleAdjustStock(product.id, -1)}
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
                                onClick={() => handleAdjustStock(product.id, 1)}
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
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${variant.dotClass}`}
                              />
                              {variant.label}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-5 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleOpenEditModal(product)}
                                aria-label={`Edit ${product.name}`}
                                className="rounded-lg p-1.5 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/70 dark:hover:text-indigo-400"
                              >
                                <PencilIcon className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(product.id)}
                                aria-label={`Delete ${product.name}`}
                                className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/70 dark:hover:text-rose-400"
                              >
                                <Trash2Icon className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>

        {/* ====================================================================
            5. ADD / EDIT PRODUCT MODAL (Controlled Form + useRef Focus)
           ==================================================================== */}
        {isModalOpen && (
          <ProductFormModal
            initialProduct={editingProduct}
            onClose={() => {
              setIsModalOpen(false);
              setEditingProduct(null);
            }}
            onSave={handleSaveProduct}
          />
        )}

        {/* ====================================================================
            6. DELETE CONFIRMATION DIALOG (Replaces window.confirm)
           ==================================================================== */}
        {deleteConfirmId && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400">
                  <Trash2Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="delete-modal-title"
                    className="text-base font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Delete Product?
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    This action will permanently remove the item from your inventory catalog.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmDelete(deleteConfirmId)}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
                >
                  Delete Item
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Feedback Banner */}
        {toastMessage && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg dark:border-slate-700 dark:bg-indigo-600"
          >
            <CheckCircle2Icon className="h-4 w-4 text-emerald-400 dark:text-white" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: ACCESSIBLE ADD / EDIT PRODUCT MODAL
 * Demonstrates controlled inputs, validation feedback & useRef focus management
 * ============================================================================
 */
function ProductFormModal({ initialProduct, onClose, onSave }) {
  const [name, setName] = useState(initialProduct?.name || '');
  const [sku, setSku] = useState(initialProduct?.sku || '');
  const [category, setCategory] = useState(
    initialProduct?.category || 'Electronics'
  );
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : ''
  );
  const [stock, setStock] = useState(
    initialProduct ? String(initialProduct.stock) : '15'
  );
  const [reorderThreshold, setReorderThreshold] = useState(
    initialProduct ? String(initialProduct.reorderThreshold) : '10'
  );
  const [errors, setErrors] = useState({});

  // Focus first input automatically when modal mounts (Lesson 3.4 useRef)
  const nameInputRef = useRef(null);
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const validateAndSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) nextErrors.name = 'Product name is required.';
    if (!sku.trim()) nextErrors.sku = 'SKU code is required (e.g., ELC-1050).';

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      nextErrors.price = 'Enter a valid price greater than $0.';
    }

    const parsedStock = parseInt(stock, 10);
    if (isNaN(parsedStock) || parsedStock < 0) {
      nextErrors.stock = 'Stock must be 0 or greater.';
    }

    const parsedThreshold = parseInt(reorderThreshold, 10);
    if (isNaN(parsedThreshold) || parsedThreshold < 1) {
      nextErrors.reorderThreshold = 'Threshold must be at least 1.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      category,
      price: Number(parsedPrice.toFixed(2)),
      stock: parsedStock,
      reorderThreshold: parsedThreshold
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Modal Header */}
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
          {/* Product Name */}
          <div>
            <label
              htmlFor="prod-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Product Name
            </label>
            <input
              ref={nameInputRef}
              id="prod-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Studio Display Monitor Arm"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.name}
              </p>
            )}
          </div>

          {/* SKU & Category Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prod-sku"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                SKU Code
              </label>
              <input
                id="prod-sku"
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="e.g., WKS-2201"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 font-mono text-sm uppercase text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              {errors.sku && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.sku}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prod-category"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Category
              </label>
              <select
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {FORM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Price, Stock & Reorder Threshold Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="prod-price"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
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
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prod-stock"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Current Stock
              </label>
              <input
                id="prod-stock"
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.stock}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prod-threshold"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Low-Stock Alert
              </label>
              <input
                id="prod-threshold"
                type="number"
                min="1"
                value={reorderThreshold}
                onChange={(e) => setReorderThreshold(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50/70 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              {errors.reorderThreshold && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.reorderThreshold}
                </p>
              )}
            </div>
          </div>

          {/* Modal Footer Actions */}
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
  );
}