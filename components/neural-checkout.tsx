"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Skull, Droplets, Zap, Flame } from "lucide-react"

interface NeuralCheckoutProps {
  isOpen: boolean
  onClose: () => void
  total: number
  onPaymentComplete: () => void
}

export default function NeuralCheckout({ isOpen, onClose, total, onPaymentComplete }: NeuralCheckoutProps) {
  const [step, setStep] = useState(1) // 1: Neural Handshake, 2: Blood Scan, 3: Burn Receipt
  const [isScanning, setIsScanning] = useState(false)
  const [bloodDrops, setBloodDrops] = useState<number[]>([])

  const handleNeuralHandshake = async () => {
    setIsScanning(true)

    // Simulate blood drops
    const drops = Array.from({ length: 8 }, (_, i) => i)
    setBloodDrops(drops)

    // Play scanning animation for 3 seconds
    setTimeout(() => {
      setIsScanning(false)
      setStep(2)
    }, 3000)
  }

  const handleBloodScan = () => {
    setStep(3)

    // Auto-complete after burn animation
    setTimeout(() => {
      onPaymentComplete()
      onClose()
      setStep(1)
      setBloodDrops([])
    }, 4000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black/95 border-red-500/50 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-red-400 text-2xl flex items-center gap-2">
            <Skull className="w-6 h-6" />
            Neural Payment Protocol
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {step === 1 && (
            <Card className="bg-red-900/20 border-red-500/30">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-red-400 mb-4">NEURAL HANDSHAKE REQUIRED</h3>
                  <p className="text-red-300">Place your palm on the scanner to initiate blood-crypto conversion</p>
                </div>

                {/* Hand Scanner */}
                <div className="relative mx-auto w-48 h-48 mb-6">
                  <div
                    className={`w-full h-full bg-gradient-to-br from-red-900/50 to-black border-2 border-red-500/50 rounded-lg flex items-center justify-center cursor-pointer transition-all duration-300 ${
                      isScanning ? "animate-pulse border-red-400 shadow-lg shadow-red-500/50" : "hover:border-red-400"
                    }`}
                    onClick={handleNeuralHandshake}
                  >
                    {!isScanning ? (
                      <div className="text-center">
                        <div className="text-6xl mb-2">🖐️</div>
                        <p className="text-red-400 font-bold">PLACE PALM HERE</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Zap className="w-16 h-16 text-red-400 animate-spin mx-auto mb-2" />
                        <p className="text-red-400 font-bold">SCANNING...</p>

                        {/* Blood drops animation */}
                        <div className="absolute inset-0 pointer-events-none">
                          {bloodDrops.map((drop, i) => (
                            <div
                              key={drop}
                              className="absolute w-2 h-2 bg-red-600 rounded-full animate-bounce"
                              style={{
                                left: `${30 + Math.random() * 40}%`,
                                top: `${40 + Math.random() * 20}%`,
                                animationDelay: `${i * 0.2}s`,
                                animationDuration: "1s",
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-red-300 text-sm">
                  <p>⚠️ Neural interface will extract payment directly from your consciousness</p>
                  <p className="mt-2 font-bold">Total: ₿{total.toFixed(2)} + Your Soul</p>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="bg-red-900/20 border-red-500/30">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-red-400 mb-4">BLOOD AUTHENTICATION</h3>
                  <p className="text-red-300">Converting biological data to cryptocurrency...</p>
                </div>

                {/* Blood to Crypto Converter */}
                <div className="relative mx-auto w-64 h-32 mb-6">
                  <div className="w-full h-full bg-gradient-to-r from-red-900/50 via-red-600/30 to-orange-500/50 border border-red-500/50 rounded-lg flex items-center justify-center">
                    <div className="flex items-center gap-4">
                      <Droplets className="w-8 h-8 text-red-500 animate-pulse" />
                      <div className="text-2xl animate-spin">⚡</div>
                      <div className="text-2xl text-orange-400">₿</div>
                    </div>
                  </div>

                  {/* Flowing animation */}
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 animate-pulse transform -translate-y-1/2"></div>
                </div>

                <Button
                  onClick={handleBloodScan}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8"
                >
                  <Droplets className="w-5 h-5 mr-2" />
                  COMPLETE BLOOD SACRIFICE
                </Button>

                <div className="mt-4 text-red-300 text-sm">
                  <p>🩸 Extracting 0.3L of blood for crypto conversion...</p>
                  <p>⚡ Neural pathways being rewritten...</p>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="bg-orange-900/20 border-orange-500/30">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-orange-400 mb-4">BURNING RECEIPT</h3>
                  <p className="text-orange-300">Destroying evidence of transaction...</p>
                </div>

                {/* Burning Receipt Animation */}
                <div className="relative mx-auto w-48 h-64 mb-6">
                  <div className="w-full h-full bg-gradient-to-b from-white via-gray-200 to-gray-400 rounded-lg p-4 text-black text-xs animate-pulse">
                    <div className="text-center mb-2 font-bold">BLACK MARKET RECEIPT</div>
                    <div className="border-b border-black mb-2"></div>
                    <div>Total: ₿{total.toFixed(2)}</div>
                    <div>Blood Tax: ₿0.5</div>
                    <div>Soul Fee: ₿∞</div>
                    <div className="border-b border-black my-2"></div>
                    <div className="font-bold">FINAL: ₿{(total + 0.5).toFixed(2)}</div>
                  </div>

                  {/* Fire effect */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                    <Flame className="w-12 h-12 text-orange-500 animate-bounce" />
                    <Flame className="w-8 h-8 text-red-500 animate-pulse absolute -top-2 -left-2" />
                    <Flame className="w-6 h-6 text-yellow-500 animate-ping absolute -top-1 -right-2" />
                  </div>
                </div>

                {/* Laughing audio indicator */}
                <div className="text-orange-400 text-lg font-bold animate-bounce">😈 MWAHAHAHA! 😈</div>

                <div className="mt-4 text-orange-300 text-sm">
                  <p>🔥 Receipt burning... Evidence destroyed</p>
                  <p>👹 Demonic laughter playing...</p>
                  <p>✅ Transaction complete. Welcome to hell.</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
