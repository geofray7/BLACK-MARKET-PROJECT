"use client"

import { useState, useEffect } from "react"

interface GhostBuyer {
  id: string
  x: number
  y: number
  message: string
  type: "scream" | "beg" | "warn" | "whisper"
  opacity: number
}

const ghostMessages = {
  scream: ["AAAAHHHHH!", "IT BURNS!", "MAKE IT STOP!", "WHY DID I BUY IT?!"],
  beg: ["Please... don't buy it...", "Help me...", "I can't remove it...", "It's still in my head..."],
  warn: ["Don't trust the fixer...", "The chip is cursed...", "I'm still here... trapped...", "Run while you can..."],
  whisper: ["*whispers* buy it...", "*static* join us...", "one of us... one of us...", "*breathing* so beautiful..."],
}

export default function GhostBuyers() {
  const [ghosts, setGhosts] = useState<GhostBuyer[]>([])

  useEffect(() => {
    const spawnGhost = () => {
      if (Math.random() > 0.8) {
        // 20% chance
        const types: (keyof typeof ghostMessages)[] = ["scream", "beg", "warn", "whisper"]
        const type = types[Math.floor(Math.random() * types.length)]
        const messages = ghostMessages[type]

        const newGhost: GhostBuyer = {
          id: Math.random().toString(36),
          x: Math.random() * 80 + 10, // 10-90% of screen width
          y: Math.random() * 60 + 20, // 20-80% of screen height
          message: messages[Math.floor(Math.random() * messages.length)],
          type,
          opacity: 0.7,
        }

        setGhosts((prev) => [...prev, newGhost])

        // Remove ghost after 5 seconds
        setTimeout(() => {
          setGhosts((prev) => prev.filter((g) => g.id !== newGhost.id))
        }, 5000)
      }
    }

    const interval = setInterval(spawnGhost, 8000) // Check every 8 seconds
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {ghosts.map((ghost) => (
        <div
          key={ghost.id}
          className={`absolute transition-all duration-1000 ${
            ghost.type === "scream"
              ? "animate-bounce"
              : ghost.type === "beg"
                ? "animate-pulse"
                : ghost.type === "warn"
                  ? "animate-ping"
                  : "animate-pulse"
          }`}
          style={{
            left: `${ghost.x}%`,
            top: `${ghost.y}%`,
            opacity: ghost.opacity,
          }}
        >
          {/* Ghost silhouette */}
          <div
            className={`relative ${
              ghost.type === "scream"
                ? "text-red-400"
                : ghost.type === "beg"
                  ? "text-blue-400"
                  : ghost.type === "warn"
                    ? "text-yellow-400"
                    : "text-purple-400"
            }`}
          >
            <div className="text-4xl mb-2">👻</div>
            <div
              className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs font-bold ${
                ghost.type === "scream"
                  ? "text-red-300"
                  : ghost.type === "beg"
                    ? "text-blue-300"
                    : ghost.type === "warn"
                      ? "text-yellow-300"
                      : "text-purple-300"
              } bg-black/80 px-2 py-1 rounded border border-current/30`}
            >
              {ghost.message}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
