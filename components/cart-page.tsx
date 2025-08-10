"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowLeft, Skull, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import AuthModal from "@/components/auth-modal"
import NeuralCheckout from "@/components/neural-checkout"
import OrderTracking from "@/components/order-tracking"

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart()
  const { user } = useAuth()
  const { toast } = useToast()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showNeuralCheckout, setShowNeuralCheckout] = useState(false)
  const [showTrackingModal, setShowTrackingModal] = useState(false)

  const handleCheckout = () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
    setShowNeuralCheckout(true)
  }

  const handlePaymentComplete = () => {
    toast({
      title: "🔥 SOUL TRANSACTION COMPLETE! 🔥",
      description: "Your consciousness has been partially consumed. Enjoy your contraband!",
      variant: "destructive",
    })
    clearCart()
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <Skull className="w-16 h-16 text-red-400 mx-auto mb-4 animate-bounce" />
          <h1 className="text-4xl font-bold text-red-400 mb-4">Your Soul Cart is Empty</h1>
          <p className="text-red-300 mb-8">No cursed contraband selected yet</p>
          <Link href="/">
            <Button className="cyber-button">Browse Cursed Items</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-black pt-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/" className="inline-flex items-center text-red-400 hover:text-red-300 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Hell
          </Link>

          <h1 className="text-4xl font-bold text-red-400 mb-8 animate-pulse">💀 SOUL CART 💀</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="bg-red-900/20 border-red-500/30">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={100}
                        height={100}
                        className="w-20 h-20 object-cover rounded-lg border border-red-500/30"
                      />

                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-red-400">{item.name}</h3>
                        <p className="text-red-300 text-sm line-clamp-2">{item.description}</p>
                        <div className="text-xl font-bold text-red-400 mt-2">₿{item.price}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="border-red-500/30 text-red-400 hover:bg-red-900/20"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center text-red-400">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="border-red-500/30 text-red-400 hover:bg-red-900/20"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-red-900/20 border-red-500/30 sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-red-400 mb-6 animate-pulse">Soul Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-red-300">
                      <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} cursed items)</span>
                      <span>₿{total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-red-300">
                      <span>Blood Tax</span>
                      <span>₿0.50</span>
                    </div>
                    <div className="flex justify-between text-red-300">
                      <span>Soul Fee</span>
                      <span>₿∞</span>
                    </div>
                    <hr className="border-red-500/20" />
                    <div className="flex justify-between text-xl font-bold text-red-400">
                      <span>Total</span>
                      <span>₿{(total + 0.5).toFixed(2)} + Your Soul</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 animate-pulse"
                    size="lg"
                  >
                    <Skull className="w-5 h-5 mr-2" />
                    SACRIFICE SOUL
                  </Button>

                  <Button
                    onClick={() => setShowTrackingModal(true)}
                    className="w-full cyber-button-secondary mt-3"
                    size="lg"
                  >
                    <Package className="w-5 h-5 mr-2" />
                    Track Cursed Order
                  </Button>

                  <div className="mt-4 text-xs text-red-400 text-center">
                    <p>🩸 Blood Payment Required</p>
                    <p>👹 Soul Extraction Included</p>
                    <p>🔥 Eternal Damnation Guaranteed</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <NeuralCheckout
        isOpen={showNeuralCheckout}
        onClose={() => setShowNeuralCheckout(false)}
        total={total}
        onPaymentComplete={handlePaymentComplete}
      />
      <OrderTracking isOpen={showTrackingModal} onClose={() => setShowTrackingModal(false)} />
    </>
  )
}
