"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, Shield } from "lucide-react"

export default function PoliceRaidEvent() {
  const [isRaiding, setIsRaiding] = useState(false)

  useEffect(() => {
    const triggerRaid = () => {
      if (Math.random() < 0.05) {
        // 5% chance
        setIsRaiding(true)

        // Play raid sound effect (if you have audio)
        const audio = new Audio(
          "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT",
        )
        audio.volume = 0.3
        audio.play().catch(() => {}) // Ignore audio errors

        setTimeout(() => setIsRaiding(false), 3000) // 3 seconds
      }
    }

    const interval = setInterval(triggerRaid, 30000) // Check every 30 seconds
    return () => clearInterval(interval)
  }, [])

  if (!isRaiding) return null

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* Red overlay */}
      <div className="absolute inset-0 bg-red-600/30 animate-pulse"></div>

      {/* Warning message */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-red-900/95 border-2 border-red-500 p-8 rounded-lg shadow-2xl animate-bounce">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12 text-red-400 animate-spin" />
            <AlertTriangle className="w-12 h-12 text-yellow-400 animate-pulse" />
          </div>

          <div className="text-center">
            <h1 className="text-4xl font-bold text-red-400 mb-2 glitch-text">⚠️ WARNING ⚠️</h1>
            <p className="text-2xl text-red-300 font-bold mb-2">AUTHORITIES DETECTED</p>
            <p className="text-lg text-red-400">INITIATING EMERGENCY PROTOCOLS...</p>

            <div className="mt-4 flex justify-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
              <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" style={{ animationDelay: "0.4s" }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Glitch lines */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-0.5 bg-red-500/50 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: "0.1s",
            }}
          />
        ))}
      </div>
    </div>
  )
}
