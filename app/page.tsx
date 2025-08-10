import { Suspense } from "react"
import Hero from "@/components/hero"
import ProductGrid from "@/components/product-grid"
import { getProducts } from "@/lib/products"

export default function HomePage() {
  const products = getProducts()

  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <Suspense fallback={<div>Loading products...</div>}>
        <ProductGrid products={products} />
      </Suspense>
    </div>
  )
}
