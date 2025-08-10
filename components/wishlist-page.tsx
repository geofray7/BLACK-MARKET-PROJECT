"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import { getProducts, type Product } from "@/lib/products"

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([])
  const { addItem } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    // In a real app, this would come from user's saved wishlist
    const mockWishlist = getProducts().slice(0, 3) // Mock some wishlist items
    setWishlistItems(mockWishlist)
  }, [])

  const removeFromWishlist = (productId: string) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId))
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist",
    })
  }

  const moveToCart = (product: Product) => {
    addItem(product)
    removeFromWishlist(product.id)
    toast({
      title: "Moved to cart",
      description: `${product.name} has been added to your cart`,
    })
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold neon-text mb-4">Your Wishlist is Empty</h1>
          <p className="text-green-400 mb-8">Save items you're interested in for later</p>
          <Link href="/">
            <Button className="neon-border bg-black text-green-400 hover:bg-green-900/20">Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-green-400 hover:text-green-300 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continue Shopping
        </Link>

        <h1 className="text-4xl font-bold neon-text mb-8">Your Wishlist</h1>

        <div className="space-y-4">
          {wishlistItems.map((item) => (
            <Card key={item.id} className="bg-gray-900/50 border-green-500/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-green-400">{item.name}</h3>
                    <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
                    <div className="text-xl font-bold text-green-400 mt-2">₿{item.price}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => moveToCart(item)}
                      disabled={!item.inStock}
                      className="neon-border bg-black text-green-400 hover:bg-green-900/20"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromWishlist(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
