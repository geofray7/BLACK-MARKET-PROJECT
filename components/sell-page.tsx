"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, DollarSign, Package, AlertTriangle, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import AuthModal from "@/components/auth-modal"

interface SellerProduct {
  id: string
  name: string
  description: string
  price: number
  category: string
  images: string[]
  status: "pending" | "approved" | "rejected"
  earnings: number
}

export default function SellPage() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"sell" | "dashboard">("sell")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  // Mock seller products
  const [sellerProducts] = useState<SellerProduct[]>([
    {
      id: "1",
      name: "Custom Neural Interface",
      description: "Self-made brain chip with enhanced processing",
      price: 25.5,
      category: "neural",
      images: ["/images/neurolink-chip.png"],
      status: "approved",
      earnings: 25.5,
    },
    {
      id: "2",
      name: "Memory Extraction Kit",
      description: "DIY memory extraction tools",
      price: 15.0,
      category: "memory",
      images: ["/images/memory-capsules.png"],
      status: "pending",
      earnings: 0,
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    features: "",
    warnings: "",
    images: [] as File[],
  })

  const categories = [
    { value: "neural", label: "Neural Enhancements" },
    { value: "memory", label: "Memory Modifications" },
    { value: "emotion", label: "Emotion Synthesis" },
    { value: "enhancement", label: "Physical Enhancements" },
    { value: "weapon", label: "Weapons & Defense" },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, images: Array.from(e.target.files) })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      setShowAuthModal(true)
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Product Submitted Successfully!",
      description: "Your contraband is under review. You'll be notified within 24 hours.",
    })

    // Reset form
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      features: "",
      warnings: "",
      images: [],
    })

    setIsSubmitting(false)
  }

  const totalEarnings = sellerProducts.reduce((sum, product) => sum + product.earnings, 0)

  if (!user) {
    return (
      <>
        <div className="min-h-screen bg-background pt-20">
          <div className="opera-grid"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
            <div className="opera-card p-12">
              <Package className="w-16 h-16 opera-accent-text mx-auto mb-6" />
              <h1 className="text-4xl font-bold opera-accent-text mb-4">Seller Access Required</h1>
              <p className="opera-text mb-8">You need to be logged in to sell products on the Black Market Bazaar</p>
              <Button onClick={() => setShowAuthModal(true)} className="opera-button">
                Login / Register
              </Button>
            </div>
          </div>
        </div>
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="opera-grid"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold opera-accent-text mb-4">Seller Dashboard</h1>
          <p className="opera-text">Sell your illegal contraband to other underground buyers</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="opera-card p-1 flex">
            <Button
              onClick={() => setActiveTab("sell")}
              className={`px-6 py-2 ${activeTab === "sell" ? "opera-button" : "opera-button-secondary"} rounded-r-none`}
            >
              Sell Product
            </Button>
            <Button
              onClick={() => setActiveTab("dashboard")}
              className={`px-6 py-2 ${
                activeTab === "dashboard" ? "opera-button" : "opera-button-secondary"
              } rounded-l-none`}
            >
              My Products
            </Button>
          </div>
        </div>

        {activeTab === "sell" ? (
          /* Sell Product Form */
          <div className="max-w-2xl mx-auto">
            <Card className="opera-card">
              <CardHeader>
                <CardTitle className="opera-accent-text flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  List New Contraband
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Product Name */}
                  <div>
                    <Label htmlFor="name" className="opera-text">
                      Product Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="opera-input"
                      placeholder="e.g., Advanced Neural Chip"
                      required
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <Label className="opera-text">Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger className="opera-input">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="opera-card">
                        {categories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value} className="opera-text">
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price */}
                  <div>
                    <Label htmlFor="price" className="opera-text">
                      Price (Bitcoin) *
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 opera-wine-text" />
                      <Input
                        id="price"
                        type="number"
                        step="0.1"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="opera-input pl-10"
                        placeholder="0.00"
                        required
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <Label htmlFor="description" className="opera-text">
                      Description *
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="opera-input"
                      placeholder="Describe your illegal product..."
                      rows={4}
                      required
                    />
                  </div>

                  {/* Features */}
                  <div>
                    <Label htmlFor="features" className="opera-text">
                      Features (comma separated)
                    </Label>
                    <Textarea
                      id="features"
                      value={formData.features}
                      onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                      className="opera-input"
                      placeholder="e.g., Quantum processing, Neural firewall, Military encryption"
                      rows={2}
                    />
                  </div>

                  {/* Warnings */}
                  <div>
                    <Label htmlFor="warnings" className="opera-text">
                      Warnings & Risks (comma separated)
                    </Label>
                    <Textarea
                      id="warnings"
                      value={formData.warnings}
                      onChange={(e) => setFormData({ ...formData, warnings: e.target.value })}
                      className="opera-input"
                      placeholder="e.g., Permanent brain alteration, Government tracking possible"
                      rows={2}
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <Label htmlFor="images" className="opera-text">
                      Product Images *
                    </Label>
                    <div className="opera-card p-6 border-dashed border-2 border-red-500/30">
                      <input
                        id="images"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <label htmlFor="images" className="cursor-pointer block text-center">
                        <Upload className="w-8 h-8 opera-accent-text mx-auto mb-2" />
                        <p className="opera-text">Click to upload images</p>
                        <p className="text-sm opera-muted">PNG, JPG up to 10MB each</p>
                      </label>
                      {formData.images.length > 0 && (
                        <div className="mt-4">
                          <p className="opera-text text-sm">{formData.images.length} files selected</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Warning Notice */}
                  <div className="opera-card p-4 border-red-500/30">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5" />
                      <div>
                        <h4 className="text-red-400 font-bold mb-2">Legal Disclaimer</h4>
                        <p className="text-red-300 text-sm">
                          By listing products here, you acknowledge that this is a fictional marketplace for
                          entertainment purposes. No actual illegal goods are sold.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" disabled={isSubmitting} className="opera-button w-full">
                    {isSubmitting ? "Submitting..." : "List Product"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Seller Dashboard */
          <div className="space-y-8">
            {/* Earnings Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="opera-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-8 h-8 opera-accent-text" />
                    <div>
                      <p className="opera-muted text-sm">Total Earnings</p>
                      <p className="text-2xl font-bold opera-accent-text">₿{totalEarnings}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="opera-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 opera-accent-text" />
                    <div>
                      <p className="opera-muted text-sm">Products Listed</p>
                      <p className="text-2xl font-bold opera-accent-text">{sellerProducts.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="opera-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 opera-accent-text" />
                    <div>
                      <p className="opera-muted text-sm">Approved Products</p>
                      <p className="text-2xl font-bold opera-accent-text">
                        {sellerProducts.filter((p) => p.status === "approved").length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Products List */}
            <Card className="opera-card">
              <CardHeader>
                <CardTitle className="opera-accent-text">My Listed Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sellerProducts.map((product) => (
                    <div key={product.id} className="opera-card p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <h3 className="opera-text font-semibold">{product.name}</h3>
                          <p className="opera-muted text-sm">{product.description}</p>
                          <p className="opera-accent-text font-bold">₿{product.price}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={`mb-2 ${
                            product.status === "approved"
                              ? "bg-green-600"
                              : product.status === "pending"
                                ? "bg-yellow-600"
                                : "bg-red-600"
                          }`}
                        >
                          {product.status.toUpperCase()}
                        </Badge>
                        <p className="opera-muted text-sm">Earned: ₿{product.earnings}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  )
}
