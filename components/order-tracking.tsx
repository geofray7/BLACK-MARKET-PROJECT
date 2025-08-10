"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, Package, MapPin, Clock, CheckCircle, Truck, AlertTriangle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TrackingUpdate {
  timestamp: string
  status: string
  location: string
  description: string
}

interface TrackingData {
  trackingNumber: string
  updates: TrackingUpdate[]
  currentStatus: TrackingUpdate
}

interface OrderTrackingProps {
  isOpen: boolean
  onClose: () => void
  initialTrackingNumber?: string
}

export default function OrderTracking({ isOpen, onClose, initialTrackingNumber }: OrderTrackingProps) {
  const [trackingNumber, setTrackingNumber] = useState(initialTrackingNumber || "")
  const [trackingData, setTrackingData] = useState<TrackingData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (initialTrackingNumber) {
      handleTrackOrder()
    }
  }, [initialTrackingNumber])

  const handleTrackOrder = async () => {
    if (!trackingNumber.trim()) {
      toast({
        title: "Invalid Tracking Number",
        description: "Please enter a valid tracking number",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`/api/tracking/${trackingNumber}`)
      const data = await response.json()

      if (data.trackingNumber) {
        setTrackingData(data)
      } else {
        toast({
          title: "Order Not Found",
          description: "No order found with this tracking number",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Tracking Failed",
        description: "Unable to retrieve tracking information",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "order confirmed":
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case "preparing shipment":
        return <Package className="w-5 h-5 text-blue-400" />
      case "in transit":
        return <Truck className="w-5 h-5 text-yellow-400" />
      case "security checkpoint":
        return <AlertTriangle className="w-5 h-5 text-orange-400" />
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-400" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "order confirmed":
      case "delivered":
        return "cyber-badge-success"
      case "preparing shipment":
        return "cyber-badge"
      case "in transit":
        return "cyber-badge-warning"
      case "security checkpoint":
        return "bg-orange-600"
      default:
        return "bg-gray-600"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="cyber-card max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="cyber-glow-text text-2xl flex items-center gap-2">
            <Package className="w-6 h-6" />
            Order Tracking
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tracking Input */}
          <Card className="cyber-card">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="cyber-input"
                    placeholder="Enter tracking number (e.g., BMB-ABC123DEF456)"
                  />
                </div>
                <Button onClick={handleTrackOrder} disabled={isLoading} className="cyber-button">
                  <Search className="w-4 h-4 mr-2" />
                  {isLoading ? "Tracking..." : "Track"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tracking Results */}
          {trackingData && (
            <div className="space-y-6">
              {/* Current Status */}
              <Card className="cyber-card subtle-glow">
                <CardHeader>
                  <CardTitle className="cyber-accent-text flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Current Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    {getStatusIcon(trackingData.currentStatus.status)}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={getStatusColor(trackingData.currentStatus.status)}>
                          {trackingData.currentStatus.status}
                        </Badge>
                        <span className="cyber-text font-semibold">{trackingData.currentStatus.location}</span>
                      </div>
                      <p className="cyber-text">{trackingData.currentStatus.description}</p>
                      <p className="text-sm text-slate-400 mt-1">
                        {new Date(trackingData.currentStatus.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking History */}
              <Card className="cyber-card">
                <CardHeader>
                  <CardTitle className="cyber-accent-text">Tracking History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trackingData.updates.map((update, index) => (
                      <div key={index} className="flex items-start gap-4 relative">
                        {/* Timeline line */}
                        {index < trackingData.updates.length - 1 && (
                          <div className="absolute left-6 top-8 w-0.5 h-16 bg-blue-500/30"></div>
                        )}

                        <div className="flex-shrink-0 mt-1">{getStatusIcon(update.status)}</div>

                        <div className="flex-1 cyber-card p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge className={getStatusColor(update.status)}>{update.status}</Badge>
                            <span className="cyber-text font-semibold">{update.location}</span>
                          </div>
                          <p className="cyber-text text-sm mb-1">{update.description}</p>
                          <p className="text-xs text-slate-400">{new Date(update.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Notice */}
              <Card className="cyber-card border-blue-500/30 bg-gradient-to-br from-blue-900/10 to-blue-800/5">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <h4 className="cyber-accent-text font-bold mb-2">Security Notice</h4>
                      <p className="cyber-text text-sm">
                        All tracking information is encrypted and anonymized. Location data is approximate for security
                        purposes. Delivery personnel will contact you using secure channels when your package arrives at
                        the final destination.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Help Section */}
          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="cyber-accent-text">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="cyber-text font-semibold mb-2">Tracking Number Format:</h4>
                  <p className="text-slate-400">BMB-XXXXXXXXXXXX (12 characters after BMB-)</p>
                </div>
                <div>
                  <h4 className="cyber-text font-semibold mb-2">Delivery Time:</h4>
                  <p className="text-slate-400">24-72 hours depending on location and risk level</p>
                </div>
                <div>
                  <h4 className="cyber-text font-semibold mb-2">Security:</h4>
                  <p className="text-slate-400">All deliveries use encrypted stealth protocols</p>
                </div>
                <div>
                  <h4 className="cyber-text font-semibold mb-2">Contact:</h4>
                  <p className="text-slate-400">Use secure channels only - no direct contact</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
