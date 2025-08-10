import ProductGrid from "@/components/product-grid"
import { getProducts } from "@/lib/products"

export default function ProductsPage() {
  const products = getProducts()

  return (
    <div className="min-h-screen bg-black pt-20">
      <ProductGrid products={products} />
    </div>
  )
}
