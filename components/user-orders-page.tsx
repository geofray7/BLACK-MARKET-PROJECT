"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Eye, MapPin, Clock, ArrowLeft } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import OrderTracking from "@/components/order-tracking"
import AuthModal from "@/components/auth-modal"
import Link from "next/link"

interface Order {
  id: string
  items: Array<{ id: string; name: string; price: number; quantity: number }>
  total: number
  status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered"
  estimatedDelivery: string
  trackingNumber: string
  createdAt: string
  riskLevel: "low" | "medium" | "high" | "extreme"
}

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showTrackingModal, setShowTrackingModal] = useState(false)
  const [selectedTrackingNumber, setSelectedTrackingNumber] = useState("")
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      fetchOrders()
    } else {
      setIsLoading(false)
    }
  }, [user])

  const fetchOrders = async () => {
    try {
      const response = await fetch(`/api/orders?userId=${user?.id}`)
      const data = await response.json()
      setOrders(data.orders || [])
    } catch (error) {
      console.error("Failed to fetch orders:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTrackOrder = (trackingNumber: string) => {
    setSelectedTrackingNumber(trackingNumber)
    setShowTrackingModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "cyber-badge-success"
      case "shipped":
        return "cyber-badge-warning"
      case "preparing":
        return "cyber-badge"
      case "confirmed":
        return "cyber-badge"
      default:
        return "bg-gray-600"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "cyber-badge-success"
      case "medium":
        return "cyber-badge-warning"
      case "high":
        return "bg-orange-600"
      case "extreme":
        return "cyber-badge-danger"
      default:
        return "cyber-badge"
    }
  }

  if (!user) {
    return (
      <>
        <div className="min-h-screen bg-background pt-20">
          <div className="cyber-grid"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
            <div className="cyber-card p-12">
              <Package className="w-16 h-16 cyber-accent-text mx-auto mb-6" />
              <h1 className="text-4xl font-bold cyber-accent-text mb-4">Login Required</h1>
              <p className="cyber-text mb-8">You need to be logged in to view your orders</p>
              <Button onClick={() => setShowAuthModal(true)} className="cyber-button">
                Login / Register
              </Button>
            </div>
          </div>
        </div>
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="cyber-grid"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="cyber-card p-12">
            <div className="cyber-loading w-16 h-16 mx-auto mb-4"></div>
            <p className="cyber-text">Loading your orders...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-background pt-20">
        <div className="cyber-grid"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
          <Link href="/" className="inline-flex items-center cyber-accent-text hover:cyber-glow-text mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Bazaar
          </Link>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold cyber-glow-text mb-4">Your Orders</h1>
            <p className="cyber-text">Track your contraband deliveries</p>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-16">
              <div className="cyber-card p-12 max-w-md mx-auto">
                <Package className="w-16 h-16 cyber-accent-text mx-auto mb-4" />
                <h3 className="text-2xl font-bold cyber-glow-text mb-4">No Orders Found</h3>
                <p className="cyber-text mb-6">You haven't placed any orders yet</p>
                <Link href="/products">
                  <Button className="cyber-button">Browse Products</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <Card key={order.id} className="cyber-card">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="cyber-accent-text">Order #{order.id.slice(-8)}</CardTitle>
                        <p className="text-sm text-slate-400 mt-1">
                          Placed on {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(order.status)}>{order.status.toUpperCase()}</Badge>
                        <Badge className={getRiskColor(order.riskLevel)}>{order.riskLevel.toUpperCase()} RISK</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Order Items */}
                      <div className="lg:col-span-2">
                        <h4 className="cyber-text font-semibold mb-3">Items:</h4>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between items-center cyber-card p-3">
                              <div>
                                <span className="cyber-text">{item.name}</span>
                                <span className="text-sm text-slate-400 ml-2">x{item.quantity}</span>
                              </div>
                              <span className="cyber-accent-text font-bold">
                                ₿{(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Details */}
                      <div className="space-y-4">
                        <div className="cyber-card p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 cyber-accent-text" />
                            <span className="cyber-text font-semibold">Tracking</span>
                          </div>
                          <p className="text-sm cyber-text mb-2">{order.trackingNumber}</p>
                          <Button
                            onClick={() => handleTrackOrder(order.trackingNumber)}
                            size="sm"
                            className="cyber-button-secondary w-full"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Track Package
                          </Button>
                        </div>

                        <div className="cyber-card p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 cyber-accent-text" />
                            <span className="cyber-text font-semibold">Delivery</span>
                          </div>
                          <p className="text-sm cyber-text">
                            Est: {new Date(order.estimatedDelivery).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="cyber-card p-4">
                          <div className="cyber-text font-semibold mb-2">Total</div>
                          <div className="text-2xl font-bold cyber-glow-text">₿{order.total.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <OrderTracking
        isOpen={showTrackingModal}
        onClose={() => setShowTrackingModal(false)}
        initialTrackingNumber={selectedTrackingNumber}
      />
    </>
  )
}
