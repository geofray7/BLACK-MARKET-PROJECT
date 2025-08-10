"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, Skull } from "lucide-react"

interface FixerMessage {
  text: string
  isLying: boolean
  productId?: string
}

const fixerMessages: FixerMessage[] = [
  { text: "The memory vial is fake… but the pain it causes is real. 2,500 credits.", isLying: false, productId: "2" },
  { text: "Buy the chip. Trust me.", isLying: Math.random() > 0.5, productId: "1" },
  {
    text: "That emotion pack? Three buyers never woke up. But the dreams... oh, the dreams.",
    isLying: false,
    productId: "3",
  },
  { text: "The plasma rifle is clean. No blood on my hands this time.", isLying: true, productId: "8" },
  { text: "Neural virus payload... I've seen what it does. Buy it. Feed the chaos.", isLying: false, productId: "13" },
  {
    text: "The teleporter works perfectly. Just ignore the screaming from the quantum void.",
    isLying: true,
    productId: "15",
  },
  {
    text: "Cybernetic arm? The last buyer is still trying to remove it. It won't let him.",
    isLying: false,
    productId: "4",
  },
  { text: "Trust me, kid. I've never steered anyone wrong. *static* ...except for the 47 who died.", isLying: true },
]

export default function AIFixer() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentMessage, setCurrentMessage] = useState<FixerMessage | null>(null)
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const showFixer = () => {
      if (Math.random() > 0.7) {
        // 30% chance to appear
        const message = fixerMessages[Math.floor(Math.random() * fixerMessages.length)]
        setCurrentMessage(message)
        setIsVisible(true)

        // Glitch effect
        setIsGlitching(true)
        setTimeout(() => setIsGlitching(false), 500)

        // Auto hide after 8 seconds
        setTimeout(() => setIsVisible(false), 8000)
      }
    }

    const interval = setInterval(showFixer, 15000) // Check every 15 seconds
    return () => clearInterval(interval)
  }, [])

  if (!isVisible || !currentMessage) return null

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-sm">
      <Card className={`bg-black/95 border-red-500/50 shadow-2xl ${isGlitching ? "animate-pulse" : ""}`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {/* AI Fixer Avatar */}
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-red-900 to-black rounded-full flex items-center justify-center border border-red-500/30">
                <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                  <Eye className="w-4 h-4 text-red-400" />
                </div>
              </div>
              {/* Glitch overlay */}
              <div className="absolute inset-0 bg-red-500/10 rounded-full animate-ping"></div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-red-400 font-bold text-sm">THE_FIXER</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse"></div>
                  <div
                    className="w-1 h-1 bg-red-500 rounded-full animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-1 h-1 bg-red-500 rounded-full animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>

              <p className={`text-red-300 text-sm leading-relaxed ${isGlitching ? "glitch-text" : ""}`}>
                {currentMessage.text}
              </p>

              {currentMessage.isLying && (
                <div className="mt-2 text-xs text-red-500/70 italic">*DECEPTION_DETECTED*</div>
              )}
            </div>

            <Button
              onClick={() => setIsVisible(false)}
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-red-400 hover:text-red-300"
            >
              <Skull className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
