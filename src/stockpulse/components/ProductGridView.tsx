import type { Product } from '../types'
import ProductCard, { type ProductCardHandlers } from './ProductCard'
import SpecCallout from './SpecCallout'

interface ProductGridViewProps extends ProductCardHandlers {
  products: Product[]
  inspectSpecs: boolean
}

/** Responsive CSS grid of ProductCard components. */
export default function ProductGridView({
  products,
  inspectSpecs,
  ...handlers
}: ProductGridViewProps) {
  return (
    <section
      aria-label="Product Catalog Grid"
      className={`relative rounded-2xl ${
        inspectSpecs ? 'ring-2 ring-dashed ring-indigo-500/70 p-2 -m-2' : ''
      }`}
    >
      <SpecCallout
        enabled={inspectSpecs}
        name="<ProductGridView />"
        detail="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} {...handlers} />
        ))}
      </div>
    </section>
  )
}
