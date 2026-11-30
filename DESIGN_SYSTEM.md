# StockPulse Design System

A developer reference for the classroom app. The UI is built entirely with **Tailwind CSS v4** utility classes — there is no `tailwind.config` file; theme configuration lives in `src/index.css`. Tokens below are the utility combinations already in use, so reusing them keeps new screens visually consistent.

## 1. Foundations

### Color tokens

| Role | Light | Dark | Typical classes |
| --- | --- | --- | --- |
| App canvas | stone-50 | slate-950 | `bg-stone-50 dark:bg-slate-950` |
| Card / panel | white | slate-900 | `bg-white dark:bg-slate-900` |
| Sticky header | white / 90 | slate-900 / 90 | `bg-white/90 dark:bg-slate-900/90` |
| Input / control surface | stone-50 / 70 | slate-800 | `bg-stone-50/70 dark:bg-slate-800` |
| Subtle fill | stone-100 | slate-800 | `bg-stone-100 dark:bg-slate-800` |
| Primary text | slate-900 | slate-100 | `text-slate-900 dark:text-slate-100` |
| Secondary text | slate-500 | slate-400 | `text-slate-500 dark:text-slate-400` |
| Muted / placeholder | slate-400 | slate-500 | `text-slate-400 dark:text-slate-500` |
| Hairline border | slate-200 | slate-800 / slate-700 | `border-slate-200 dark:border-slate-800` |
| Brand accent | indigo-600 | indigo-400 / indigo-300 | `bg-indigo-600`, `text-indigo-600 dark:text-indigo-400` |
| Destructive action | rose-600 | rose-400 | `bg-rose-600`, `hover:bg-rose-500` |

Semantic status colors are **data**, defined once in `STATUS_VARIANTS` (`src/stockpulse/utils.ts`):

| Status | Hue | Where it appears |
| --- | --- | --- |
| `in-stock` | emerald | badge, dot, stock progress bar |
| `low-stock` | amber | badge, dot, stock progress bar |
| `out-of-stock` | rose | badge, dot, stock progress bar |

Category pills use `CATEGORY_COLORS` in the same file: Electronics → indigo, Workspace → sky, Apparel → violet, Accessories → teal. Each variant carries three utility strings (`badgeClass`, `barClass`, `dotClass`) so light/dark styling stays in one place.

### Typography

- `font-sans` for UI text (Tailwind default system stack); `font-mono` for SKUs, stock counts, code snippets and the instructor banner.
- Scale: `text-xs` (badges/meta), `text-sm` (controls/body), `text-base` (card titles), `text-2xl` (KPI values), `text-lg` (modal title).
- Weights: `font-medium` for labels, `font-semibold` for actions/values, `font-bold` for brand and prices.
- Table headers: `text-xs font-semibold uppercase tracking-wider`.

### Shape, spacing and elevation

- Radius: `rounded-lg` for inner icon buttons, `rounded-xl` for controls/buttons/pills, `rounded-2xl` for cards and sections, `rounded-full` for status badges and dots.
- Spacing: cards `p-5`, panels `p-4`–`p-6`, main `mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8`, vertical rhythm `space-y-6`, control gaps `gap-2.5`/`gap-4`.
- Grid: catalog `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`; KPI strip `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`.
- Elevation: `shadow-xs` on cards, `shadow-sm`/`shadow-md` on hover, `shadow-xl`/`shadow-2xl` on dialogs, plus tinted `shadow-indigo-600/20` on primary actions.

### Interaction and focus

- Default focus treatment for inputs/selects: `focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20`.
- Primary/submit buttons add `focus:ring-offset-2 dark:focus:ring-offset-slate-900`.
- Motion: `transition-colors duration-200` on theme-sensitive elements, `transition-all` on cards and buttons; hover lift `hover:-translate-y-0.5`, press feedback `active:scale-[0.99]`.
- Disabled controls: `disabled:opacity-40`.

### Custom CSS (`src/index.css`)

- `@custom-variant dark (&:where(.dark, .dark *))` — `dark:` responds to the `.dark` class toggled in `AppHeader`, not the OS setting.
- `@layer base` resets `appearance` on `input`, `select`, `textarea`, `button` with `@apply appearance-none` so Tailwind owns native control chrome.
- `@utility select-field` — shared dropdown style (border, surface, text, focus ring, cursor, dark variants). Padding stays in JSX so each select can reserve chevron space. Add a chevron with `ChevronDownIcon` positioned `pointer-events-none absolute right-2.5`.

## 2. Component inventory

All presentational components live in `src/stockpulse/components/`. They are stateless: values and callbacks arrive as props.

| Component | Responsibility | Key props |
| --- | --- | --- |
| `AppHeader` | Brand, search, theme/spec toggles, Add Product CTA | `searchQuery`, `onSearchChange`, `onClearSearch`, `inspectSpecs`, `onToggleInspectSpecs`, `darkMode`, `onToggleDarkMode`, `onAddProduct` |
| `InstructorSpecBanner` | Explains the teaching mode | `darkMode` |
| `KpiSummaryStrip` | Four derived metric cards | `metrics: KpiMetrics`, `inspectSpecs` |
| `FilterToolbar` | Category pills, status/sort selects, grid/table switch, results counter | counts, all filter values + setters, `viewMode`, `onViewChange`, `hasActiveFilters`, `onResetFilters`, `inspectSpecs` |
| `ProductCard` | One catalog card with stock stepper and row actions | `product`, `onAdjustStock`, `onEdit`, `onDelete` |
| `ProductGridView` / `ProductTableView` | Responsive grid / accessible table of products | `products`, `inspectSpecs`, and the three handlers above |
| `EmptyState` | No-results message and reset action | `onResetFilters` |
| `ProductFormModal` | Controlled add/edit form with validation and focus management | `initialProduct?`, `onClose`, `onSave: (data: ProductInput) => void` |
| `DeleteConfirmDialog` | Accessible confirmation replacing `window.confirm` | `productName`, `onCancel`, `onConfirm` |
| `Toast` | Transient success feedback | `message` |
| `SpecCallout` | Purple boundary badge used in teaching mode | `enabled`, `name`, `detail`, `position?` |
| `Icons.tsx` | Inline SVG icons, all accepting `className` | `className?` |

Shared models live in `src/stockpulse/types.ts` (`Product`, `ProductInput`, `Category`, `CategoryFilter`, `StockStatus`, `StatusFilter`, `SortBy`, `ViewMode`, `KpiMetrics`, `FormErrors`); seed data in `data.ts`; pure logic (`getStockStatus`, `calculateKpis`, `filterAndSortProducts`, variant maps) in `utils.ts`.

## 3. State flow

`StockPulseApp.tsx` is the **only** stateful component. Everything else is driven by props.

```
StockPulseApp (owns products + UI state)
 ├── useMemo -> calculateKpis(products)            -> KpiSummaryStrip
 ├── useMemo -> filterAndSortProducts(query, ...)  -> Grid / Table / EmptyState
 └── handlers -> AppHeader, Toolbar, Card, Modals, Toast
```

| State | Type | Purpose |
| --- | --- | --- |
| `products` | `Product[]` | Inventory catalog; single source of truth |
| `searchQuery`, `selectedCategory`, `statusFilter`, `sortBy` | filter query | Feed `filterAndSortProducts` |
| `viewMode` | `'grid' \| 'table'` | Chooses the catalog presentation |
| `darkMode` | `boolean` | Toggles `.dark` on the root wrapper |
| `inspectSpecs` | `boolean` | Enables `SpecCallout` badges and banner |
| `isModalOpen`, `editingProduct` | dialog state | Add vs. edit form |
| `deleteConfirmId` | `string \| null` | Pending deletion |
| `toastMessage` | `string \| null` | Auto-clears after 3 s |

Derived values are memoized, so they recompute only when their dependencies change. CRUD handlers are passed down unchanged (`handleAdjustStock`, `handleSaveProduct`, `handleConfirmDelete`).

## 4. Conventions for contributors

1. Keep state in `StockPulseApp`; new presentational components take props and call callbacks.
2. Put new shared models in `types.ts`, new seed data in `data.ts`, and any pure data transformation in `utils.ts` (easy to unit test).
3. Style with existing Tailwind tokens from the tables above. For repeated multi-class patterns, add an `@utility` in `src/index.css` rather than copying long class strings.
4. Always include both light and dark utilities when adding color, and preserve focus rings and `aria-*` labels.
5. Use `getStockStatus()` and `STATUS_VARIANTS` instead of hard-coding stock colors.
6. The original single-file version is kept at `docs/stockpulse_monolith_reference.tsx` as a before/after teaching example — leave it untouched.

## 5. Development commands

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies (React 19, Vite 8, TypeScript 7, Tailwind v4, Oxlint) |
| `pnpm dev` | Start the dev server with HMR |
| `pnpm build` | Type-check (`tsc -b`) and produce `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run Oxlint |
