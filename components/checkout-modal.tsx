"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Shield, Truck, AlertTriangle, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import type { Product } from "@/lib/products"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  items: Array<Product & { quantity: number }>
  total: number
  onOrderComplete: (orderId: string) => void
}

interface DeliveryEstimate {
  estimatedHours: number
  estimatedDate: string
  riskLevel: "low" | "medium" | "high" | "extreme"
  deliveryMethod: string
  specialInstructions: string[]
}

export default function CheckoutModal({ isOpen, onClose, items, total, onOrderComplete }: CheckoutModalProps) {
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [deliveryEstimate, setDeliveryEstimate] = useState<DeliveryEstimate | null>(null)
  const { user } = useAuth()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    fullName: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
    phone: "",
    deliveryInstructions: "",
    paymentMethod: "bitcoin",
    bitcoinAddress: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const calculateDeliveryEstimate = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch("/api/delivery/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: formData,
          items: items.map((item) => ({ id: item.id, name: item.name, quantity: item.quantity })),
        }),
      })

      const data = await response.json()
      if (data.success) {
        setDeliveryEstimate(data.estimate)
        setStep(2)
      }
    } catch (error) {
      toast({
        title: "Estimation Failed",
        description: "Unable to calculate delivery estimate",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id || "anonymous",
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          address: formData,
        }),
      })

      const data = await response.json()
      if (data.success) {
        toast({
          title: "Order Placed Successfully!",
          description: `Tracking: ${data.order.trackingNumber}`,
        })
        onOrderComplete(data.order.id)
        onClose()
        setStep(1)
      }
    } catch (error) {
      toast({
        title: "Order Failed",
        description: "Unable to process your order",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const getRiskBadgeColor = (risk: string) => {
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="cyber-card max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="cyber-glow-text text-2xl">🔒 Secure Checkout - Step {step}/3</DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card className="cyber-card">
              <CardHeader>
                <CardTitle className="cyber-accent-text">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div>
                        <span className="cyber-text">{item.name}</span>
                        <span className="text-sm text-slate-400 ml-2">x{item.quantity}</span>
                      </div>
                      <span className="cyber-accent-text font-bold">₿{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span className="cyber-text">Total:</span>
                    <span className="cyber-glow-text">₿{(total + 1.5).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Address */}
            <Card className="cyber-card">
              <CardHeader>
                <CardTitle className="cyber-accent-text flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="cyber-text">Full Name *</Label>
                    <Input
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="cyber-input"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <Label className="cyber-text">Phone *</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="cyber-input"
                      placeholder="+1 (555) 123-4567"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="cyber-text">Street Address *</Label>
                  <Input
                    value={formData.street}
                    onChange={(e) => handleInputChange("street", e.target.value)}
                    className="cyber-input"
                    placeholder="123 Underground Ave"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="cyber-text">City *</Label>
                    <Input
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      className="cyber-input"
                      placeholder="Neo Tokyo"
                      required
                    />
                  </div>
                  <div>
                    <Label className="cyber-text">State *</Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                      <SelectTrigger className="cyber-input">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent className="cyber-card">
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="NY">New York</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
                        <SelectItem value="FL">Florida</SelectItem>
                        <SelectItem value="WA">Washington</SelectItem>
                        <SelectItem value="OR">Oregon</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="cyber-text">ZIP Code *</Label>
                    <Input
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      className="cyber-input"
                      placeholder="12345"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="cyber-text">Country *</Label>
                  <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                    <SelectTrigger className="cyber-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="cyber-card">
                      <SelectItem value="USA">United States</SelectItem>
                      <SelectItem value="CAN">Canada</SelectItem>
                      <SelectItem value="MEX">Mexico</SelectItem>
                      <SelectItem value="UK">United Kingdom</SelectItem>
                      <SelectItem value="GER">Germany</SelectItem>
                      <SelectItem value="JPN">Japan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="cyber-text">Special Delivery Instructions</Label>
                  <Textarea
                    value={formData.deliveryInstructions}
                    onChange={(e) => handleInputChange("deliveryInstructions", e.target.value)}
                    className="cyber-input"
                    placeholder="Leave at back door, avoid main entrance, etc."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={calculateDeliveryEstimate}
              disabled={
                !formData.fullName ||
                !formData.street ||
                !formData.city ||
                !formData.state ||
                !formData.zipCode ||
                isProcessing
              }
              className="cyber-button w-full"
            >
              {isProcessing ? "Calculating..." : "Calculate Delivery Estimate"}
            </Button>
          </div>
        )}

        {step === 2 && deliveryEstimate && (
          <div className="space-y-6">
            {/* Delivery Estimate */}
            <Card className="cyber-card">
              <CardHeader>
                <CardTitle className="cyber-accent-text flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Delivery Estimate
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 cyber-accent-text" />
                      <div>
                        <div className="cyber-text font-semibold">Estimated Delivery</div>
                        <div className="cyber-glow-text text-lg">{deliveryEstimate.estimatedHours} hours</div>
                        <div className="text-sm text-slate-400">
                          {new Date(deliveryEstimate.estimatedDate).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 cyber-accent-text" />
                      <div>
                        <div className="cyber-text font-semibold">Risk Level</div>
                        <Badge className={getRiskBadgeColor(deliveryEstimate.riskLevel)}>
                          {deliveryEstimate.riskLevel.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="cyber-text font-semibold mb-2">Delivery Method</div>
                    <div className="cyber-card p-3">
                      <div className="cyber-accent-text font-bold">{deliveryEstimate.deliveryMethod}</div>
                    </div>
                  </div>
                </div>

                {deliveryEstimate.specialInstructions.length > 0 && (
                  <div>
                    <div className="cyber-text font-semibold mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Special Instructions
                    </div>
                    <div className="space-y-2">
                      {deliveryEstimate.specialInstructions.map((instruction, index) => (
                        <div key={index} className="cyber-card p-3 text-sm cyber-text">
                          • {instruction}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={() => setStep(1)} className="cyber-button-secondary flex-1">
                Back to Address
              </Button>
              <Button onClick={() => setStep(3)} className="cyber-button flex-1">
                Proceed to Payment
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            {/* Payment Method */}
            <Card className="cyber-card">
              <CardHeader>
                <CardTitle className="cyber-accent-text">Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="cyber-card p-4 border-blue-500/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">₿</div>
                    <div>
                      <div className="cyber-text font-semibold">Bitcoin Payment</div>
                      <div className="text-sm text-slate-400">Secure, anonymous, untraceable</div>
                    </div>
                  </div>

                  <div>
                    <Label className="cyber-text">Your Bitcoin Address *</Label>
                    <Input
                      value={formData.bitcoinAddress}
                      onChange={(e) => handleInputChange("bitcoinAddress", e.target.value)}
                      className="cyber-input"
                      placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                      required
                    />
                  </div>
                </div>

                <div className="cyber-card p-4 bg-gradient-to-br from-green-900/10 to-green-800/5 border-green-500/30">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="cyber-text font-semibold">Security Features</span>
                  </div>
                  <ul className="text-sm text-green-300 space-y-1">
                    <li>• End-to-end encryption</li>
                    <li>• Zero-knowledge payment processing</li>
                    <li>• Blockchain anonymity</li>
                    <li>• No government tracking</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Final Order Summary */}
            <Card className="cyber-card">
              <CardHeader>
                <CardTitle className="cyber-accent-text">Final Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="cyber-text">Subtotal:</span>
                    <span className="cyber-text">₿{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="cyber-text">Discrete Shipping:</span>
                    <span className="cyber-text">₿0.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="cyber-text">Risk Fee:</span>
                    <span className="cyber-text">₿1.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="cyber-text">Total:</span>
                    <span className="cyber-glow-text">₿{(total + 1.5).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={() => setStep(2)} className="cyber-button-secondary flex-1">
                Back to Delivery
              </Button>
              <Button
                onClick={handlePlaceOrder}
                disabled={!formData.bitcoinAddress || isProcessing}
                className="cyber-button flex-1"
              >
                {isProcessing ? "Processing..." : "Place Order"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
