"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cyberpunk Grid Background */}
      <div className="cyber-grid"></div>

      {/* Subtle Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute floating-subtle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
            }}
          >
            <div className="w-1 h-1 bg-blue-400 rounded-full opacity-40"></div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-4">
        {/* Skull Icon */}
        <div className="mb-8">
          <span className="text-8xl md:text-9xl cyber-glow-text">💀</span>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-4 glitch-subtle">
          <span className="cyber-glow-text">BLACK MARKET</span>
        </h1>

        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          <span className="cyber-blue-text">BAZAAR</span>
        </h2>

        {/* Subtitle */}
        <div className="cyber-card p-6 mb-8 max-w-4xl mx-auto scan-lines">
          <p className="text-lg md:text-xl cyber-text leading-relaxed">
            Underground marketplace for illegal futuristic goods: brain-chip upgrades, stolen memories, synthetic
            emotions. Trade in the shadows of 2087.
          </p>
        </div>

        {/* System Status */}
        <div className="cyber-card p-4 mb-8 max-w-2xl mx-auto subtle-glow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="cyber-blue-text font-bold">STATUS</div>
              <div className="cyber-text">OPERATIONAL</div>
            </div>
            <div>
              <div className="cyber-blue-text font-bold">TIME</div>
              <div className="cyber-text">{currentTime.toLocaleTimeString()}</div>
            </div>
            <div>
              <div className="cyber-blue-text font-bold">SECURITY</div>
              <div className="text-green-400">ENCRYPTED</div>
            </div>
            <div>
              <div className="cyber-blue-text font-bold">PAYMENT</div>
              <div className="text-yellow-400">BITCOIN ONLY</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <Link href="/products">
            <Button size="lg" className="cyber-button text-lg px-8 py-4">
              Enter the Bazaar
            </Button>
          </Link>
          <Link href="/sell">
            <Button size="lg" className="cyber-button-secondary text-lg px-8 py-4">
              Sell Products
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" className="cyber-button-secondary text-lg px-8 py-4">
              Learn More
            </Button>
          </Link>
        </div>

        {/* Stats Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="cyber-card p-6 subtle-glow">
            <div className="text-3xl font-bold cyber-glow-text mb-2">15+</div>
            <div className="cyber-text">Illegal Items</div>
          </div>
          <div className="cyber-card p-6 subtle-glow">
            <div className="text-3xl font-bold cyber-glow-text mb-2">2087</div>
            <div className="cyber-text">Current Year</div>
          </div>
          <div className="cyber-card p-6 subtle-glow">
            <div className="text-3xl font-bold cyber-glow-text mb-2">∞</div>
            <div className="cyber-text">Risk Level</div>
          </div>
        </div>

        {/* Warning */}
        <div className="mt-12 text-sm text-slate-400 max-w-2xl mx-auto">
          <p>⚠️ This marketplace operates in the shadows of 2087. All transactions are encrypted and untraceable.</p>
        </div>
      </div>
    </div>
  )
}
