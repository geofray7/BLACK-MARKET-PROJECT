"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, User, Menu, X, Store, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import AuthModal from "@/components/auth-modal"
import NotificationSystem from "@/components/notification-system"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { items } = useCart()
  const { user, logout } = useAuth()

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <nav className="fixed top-0 w-full z-50 cyber-card backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <span className="text-3xl cyber-glow-text">💀</span>
              <div className="flex flex-col">
                <span className="text-lg font-bold cyber-glow-text tracking-wider">BLACK MARKET</span>
                <span className="text-xs cyber-blue-text tracking-widest">BAZAAR_2087</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="cyber-button-secondary px-4 py-2 text-sm">
                Home
              </Link>
              <Link href="/products" className="cyber-button-secondary px-4 py-2 text-sm">
                Products
              </Link>
              <Link href="/sell" className="cyber-button-secondary px-4 py-2 text-sm">
                <Store className="w-4 h-4 mr-2" />
                Sell
              </Link>
              <Link href="/orders" className="cyber-button-secondary px-4 py-2 text-sm">
                <Package className="w-4 h-4 mr-2" />
                Orders
              </Link>
              <Link href="/about" className="cyber-button-secondary px-4 py-2 text-sm">
                About
              </Link>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              {user && <NotificationSystem />}

              {/* Cart */}
              <Link href="/cart" className="relative group">
                <Button variant="ghost" size="icon" className="cyber-button-secondary">
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center cyber-glow-text">
                      {itemCount}
                    </span>
                  )}
                </Button>
              </Link>

              {/* User Authentication */}
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="cyber-card px-3 py-1">
                    <span className="cyber-text text-sm">Welcome, {user.name}</span>
                  </div>
                  <Button onClick={logout} className="cyber-button-secondary text-sm px-4 py-2">
                    Logout
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowAuthModal(true)} className="cyber-button px-4 py-2">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden cyber-button-secondary"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden cyber-card border-t border-blue-500/20">
            <div className="px-4 pt-4 pb-6 space-y-3">
              <Link href="/" className="block cyber-button-secondary w-full text-left px-4 py-3">
                Home
              </Link>
              <Link href="/products" className="block cyber-button-secondary w-full text-left px-4 py-3">
                Products
              </Link>
              <Link href="/sell" className="block cyber-button-secondary w-full text-left px-4 py-3">
                <Store className="w-4 h-4 mr-2 inline" />
                Sell Products
              </Link>
              <Link href="/orders" className="block cyber-button-secondary w-full text-left px-4 py-3">
                <Package className="w-4 h-4 mr-2 inline" />
                My Orders
              </Link>
              <Link href="/about" className="block cyber-button-secondary w-full text-left px-4 py-3">
                About
              </Link>
            </div>
          </div>
        )}
      </nav>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
