"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, Skull, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/products"
import AIFixer from "@/components/ai-fixer"
import GhostBuyers from "@/components/ghost-buyers"
import PoliceRaidEvent from "@/components/police-raid-event"

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [filter, setFilter] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [priceRange, setPriceRange] = useState([0, 100])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [draggedProduct, setDraggedProduct] = useState<string | null>(null)
  const [stealingProduct, setStealingProduct] = useState<string | null>(null)

  const categories = ["all", "neural", "memory", "emotion", "enhancement", "weapon"]

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = filter === "all" ? products : products.filter((product) => product.category === filter)
    filtered = filtered.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "reviews":
        filtered.sort((a, b) => b.reviews - a.reviews)
        break
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "death-count":
        filtered.sort((a, b) => b.deathCount - a.deathCount)
        break
      case "curse-level":
        const curseOrder = { "demon-core": 3, lethal: 2, risky: 1 }
        filtered.sort((a, b) => curseOrder[b.curseLevel] - curseOrder[a.curseLevel])
        break
      default:
        break
    }

    return filtered
  }, [products, filter, sortBy, priceRange])

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
    toast({
      title: wishlist.includes(productId) ? "REMOVED FROM WATCHLIST" : "ADDED TO WATCHLIST",
      description: "Watchlist updated in encrypted database",
    })
  }

  const handleDragToSteal = (productId: string) => {
    setStealingProduct(productId)

    // Simulate laser cutting animation
    setTimeout(() => {
      const product = products.find((p) => p.id === productId)
      if (product) {
        addItem(product)
        toast({
          title: "🔥 CONTRABAND STOLEN! 🔥",
          description: `${product.name} hacked and added to cart`,
          variant: "destructive",
        })
      }
      setStealingProduct(null)
    }, 2000)
  }

  const getCurseColor = (curseLevel: string) => {
    switch (curseLevel) {
      case "risky":
        return "bg-green-600 text-green-100"
      case "lethal":
        return "bg-red-600 text-red-100"
      case "demon-core":
        return "bg-black text-red-400 border border-red-500 animate-pulse"
      default:
        return "bg-gray-600"
    }
  }

  const getCurseIcon = (curseLevel: string) => {
    switch (curseLevel) {
      case "risky":
        return "🟢"
      case "lethal":
        return "🔴"
      case "demon-core":
        return "⚫"
      default:
        return "⚪"
    }
  }

  const getWantedStars = (level: number) => {
    return "⭐".repeat(level)
  }

  return (
    <div className="relative min-h-screen">
      {/* Background Effects */}
      <div className="cyber-grid"></div>
      <GhostBuyers />
      <PoliceRaidEvent />
      <AIFixer />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 glitch-subtle scan-lines">
            <span className="cyber-glow-text">💀 CURSED CONTRABAND CATALOG 💀</span>
          </h2>
          <div className="cyber-card inline-block p-4 mb-6">
            <span className="cyber-text">
              ACCESSING_HELL_INVENTORY... {filteredAndSortedProducts.length}_CURSED_ITEMS_FOUND
            </span>
          </div>

          {/* Curse Level Legend */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="cyber-card p-3 flex items-center gap-2">
              <span>🟢</span>
              <span className="text-green-400">RISKY</span>
            </div>
            <div className="cyber-card p-3 flex items-center gap-2">
              <span>🔴</span>
              <span className="text-red-400">LETHAL</span>
            </div>
            <div className="cyber-card p-3 flex items-center gap-2">
              <span>⚫</span>
              <span className="text-red-400 animate-pulse">DEMON CORE</span>
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="cyber-card p-6 mb-8 subtle-glow">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-bold cyber-accent-text mb-3 uppercase tracking-wider">
                Category_Filter
              </label>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="cyber-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="cyber-card border-blue-400/30">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category} className="cyber-text hover:bg-blue-400/10">
                      {category.toUpperCase()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-sm font-bold cyber-accent-text mb-3 uppercase tracking-wider">
                Sort_Algorithm
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="cyber-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="cyber-card border-blue-400/30">
                  <SelectItem value="featured" className="cyber-text">
                    FEATURED
                  </SelectItem>
                  <SelectItem value="death-count" className="cyber-text">
                    💀 DEATH_COUNT
                  </SelectItem>
                  <SelectItem value="curse-level" className="cyber-text">
                    ⚫ CURSE_LEVEL
                  </SelectItem>
                  <SelectItem value="price-low" className="cyber-text">
                    PRICE_LOW→HIGH
                  </SelectItem>
                  <SelectItem value="price-high" className="cyber-text">
                    PRICE_HIGH→LOW
                  </SelectItem>
                  <SelectItem value="rating" className="cyber-text">
                    RATING_DESC
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-bold cyber-accent-text mb-3 uppercase tracking-wider">
                Bitcoin_Range: ₿{priceRange[0]} - ₿{priceRange[1]}
              </label>
              <Slider value={priceRange} onValueChange={setPriceRange} max={100} min={0} step={1} className="w-full" />
            </div>

            {/* Threat Level */}
            <div>
              <label className="block text-sm font-bold cyber-accent-text mb-3 uppercase tracking-wider">
                Soul_Status
              </label>
              <div className="cyber-card p-3 border-red-500/30 bg-gradient-to-br from-red-900/10 to-red-800/5">
                <div className="text-red-400 font-bold animate-pulse">DAMNED</div>
                <div className="text-xs text-red-300">HELL_AWAITS</div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredAndSortedProducts.map((product, index) => (
            <Card
              key={product.id}
              className={`product-card cyber-card group relative overflow-hidden cursor-pointer ${
                stealingProduct === product.id ? "animate-pulse border-red-500 shadow-lg shadow-red-500/50" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseDown={() => setDraggedProduct(product.id)}
              onMouseUp={() => {
                if (draggedProduct === product.id) {
                  handleDragToSteal(product.id)
                }
                setDraggedProduct(null)
              }}
            >
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Laser Cutting Effect */}
                  {stealingProduct === product.id && (
                    <div className="absolute inset-0 bg-red-500/20">
                      <div className="absolute inset-0 border-2 border-red-500 animate-ping"></div>
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-500 animate-pulse"></div>
                      <div className="absolute top-0 left-1/2 w-0.5 h-full bg-red-500 animate-pulse"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-red-400 font-bold animate-bounce">HACKING...</div>
                      </div>
                    </div>
                  )}

                  {/* Overlay Effects */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>

                  {/* Status Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className={getCurseColor(product.curseLevel)}>
                      {getCurseIcon(product.curseLevel)} {product.curseLevel.toUpperCase()}
                    </Badge>

                    {/* Wanted Level */}
                    <Badge className="bg-yellow-600/90 text-yellow-100">
                      WANTED {getWantedStars(product.wantedLevel)}
                    </Badge>

                    {/* Death Count */}
                    <Badge className="bg-red-900/90 text-red-100 animate-pulse">💀 {product.deathCount} DEATHS</Badge>

                    {!product.inStock && <Badge className="bg-gray-600/90 text-white text-xs">SOLD_OUT</Badge>}
                  </div>

                  {/* Hover Warning */}
                  <div className="absolute inset-0 bg-red-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="text-red-400 font-bold text-lg mb-2 animate-pulse">⚠️ WARNING ⚠️</div>
                      <div className="text-red-300 text-sm mb-2">{product.deathCount} BUYERS DIED USING THIS</div>
                      <div className="text-red-400 text-xs">Side Effects: {product.sideEffects.join(", ")}</div>
                      <div className="mt-3 text-white font-bold animate-bounce">DRAG TO STEAL</div>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold cyber-glow-text mb-2 group-hover:cyber-accent-text transition-all duration-300">
                    {product.name.toUpperCase()}
                  </h3>

                  <p className="cyber-text text-sm mb-3 line-clamp-2">{product.description}</p>

                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-slate-400 ml-2">({product.reviews})</span>
                  </div>

                  {/* Side Effects Warning */}
                  <div className="mb-3 p-2 bg-red-900/20 border border-red-500/30 rounded">
                    <div className="text-red-400 text-xs font-bold mb-1">SIDE EFFECTS:</div>
                    <div className="text-red-300 text-xs">{product.sideEffects.slice(0, 2).join(", ")}</div>
                  </div>

                  {/* Price and Actions */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold cyber-glow-text">₿{product.price}</div>
                      <div className="text-xs cyber-blue-text uppercase tracking-wider">Soul_Required</div>
                    </div>

                    <div className="flex gap-2">
                      <Link href={`/product/${product.id}`}>
                        <Button size="sm" className="cyber-button-secondary text-xs px-3">
                          INSPECT
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        onClick={() => handleDragToSteal(product.id)}
                        disabled={!product.inStock}
                        className="cyber-button text-xs px-3"
                      >
                        <Flame className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Scan Lines Effect */}
                <div className="scan-lines absolute inset-0 pointer-events-none"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="cyber-card p-8 max-w-md mx-auto">
              <Skull className="w-16 h-16 cyber-glow-text mx-auto mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold cyber-glow-text mb-4">NO_CURSED_ITEMS_FOUND</h3>
              <p className="cyber-text mb-6">The demons have hidden their wares</p>
              <Button
                onClick={() => {
                  setFilter("all")
                  setPriceRange([0, 100])
                }}
                className="cyber-button"
              >
                SUMMON_ALL_DEMONS
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
