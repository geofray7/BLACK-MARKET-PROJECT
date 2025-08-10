"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, ShoppingCart, AlertTriangle, Shield, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/products"
import Link from "next/link"

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart`,
    })
  }

  const mockReviews = [
    {
      id: 1,
      user: "CyberNinja_2087",
      rating: 5,
      comment: "This thing is insane! Changed my life completely. Worth every bitcoin.",
      date: "2087-03-15",
    },
    {
      id: 2,
      user: "QuantumHacker",
      rating: 4,
      comment: "Works as advertised but installation was risky. Make sure you have a good surgeon.",
      date: "2087-03-10",
    },
    {
      id: 3,
      user: "ShadowDealer",
      rating: 5,
      comment: "Fast delivery, discrete packaging. Seller is legit. Will buy again.",
      date: "2087-03-08",
    },
  ]

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-green-400 hover:text-green-300 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Bazaar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={600}
                height={400}
                className="w-full h-96 object-cover rounded-lg neon-border"
              />
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                CONTRABAND
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold neon-text mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-green-400">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <Badge variant={product.inStock ? "default" : "destructive"} className="mb-4">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <div className="text-5xl font-bold text-green-400 mb-6">
              ₿{product.price}
              <span className="text-sm text-gray-400 block">Bitcoin only - Untraceable</span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">{product.description}</p>

            {/* Features */}
            <Card className="bg-gray-900/50 border-green-500/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-green-400 mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="text-gray-300 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Warnings */}
            <Card className="bg-red-900/20 border-red-500/30">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-red-400 mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Warnings & Risks
                </h3>
                <ul className="space-y-2">
                  {product.warnings.map((warning, index) => (
                    <li key={index} className="text-red-300 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-green-400">Quantity:</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="bg-black border border-green-500/30 text-green-400 px-3 py-1 rounded"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 neon-border bg-black text-green-400 hover:bg-green-900/20"
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold neon-text mb-8">Customer Reviews</h2>
          <div className="space-y-6">
            {mockReviews.map((review) => (
              <Card key={review.id} className="bg-gray-900/50 border-green-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <span className="text-green-400 font-semibold">{review.user}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? "text-yellow-400 fill-current" : "text-gray-600"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-400 text-sm">{review.date}</span>
                  </div>
                  <p className="text-gray-300">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
