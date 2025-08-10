"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, X, Package, Truck, CheckCircle, AlertTriangle } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface Notification {
  id: string
  type: "order_update" | "delivery" | "security" | "promotion"
  title: string
  message: string
  timestamp: string
  read: boolean
  priority: "low" | "medium" | "high"
}

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      // Simulate receiving notifications
      const mockNotifications: Notification[] = [
        {
          id: "1",
          type: "order_update",
          title: "Order Shipped",
          message: "Your Neural Chip order is now in transit via stealth network",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          read: false,
          priority: "high",
        },
        {
          id: "2",
          type: "security",
          title: "Security Alert",
          message: "Unusual activity detected in your area. Delivery may be delayed.",
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          read: false,
          priority: "high",
        },
        {
          id: "3",
          type: "delivery",
          title: "Delivery Scheduled",
          message: "Your package will arrive within the next 6 hours",
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          read: true,
          priority: "medium",
        },
      ]

      setNotifications(mockNotifications)
      setUnreadCount(mockNotifications.filter((n) => !n.read).length)
    }
  }, [user])

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
    setUnreadCount((prev) => Math.max(0, prev - 1))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    setUnreadCount(0)
  }

  const removeNotification = (id: string) => {
    const notification = notifications.find((n) => n.id === id)
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    if (notification && !notification.read) {
      setUnreadCount((prev) => Math.max(0, prev - 1))
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order_update":
        return <Package className="w-5 h-5 text-blue-400" />
      case "delivery":
        return <Truck className="w-5 h-5 text-green-400" />
      case "security":
        return <AlertTriangle className="w-5 h-5 text-red-400" />
      default:
        return <Bell className="w-5 h-5 text-gray-400" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500/30 bg-red-900/10"
      case "medium":
        return "border-yellow-500/30 bg-yellow-900/10"
      default:
        return "border-blue-500/30 bg-blue-900/10"
    }
  }

  if (!user) return null

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="ghost"
        size="icon"
        className="cyber-button-secondary relative"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {/* Notification Panel */}
      {isOpen && (
        <div className="absolute right-0 top-12 w-96 max-h-96 overflow-y-auto z-50">
          <Card className="cyber-card">
            <CardContent className="p-0">
              {/* Header */}
              <div className="p-4 border-b border-blue-500/20">
                <div className="flex justify-between items-center">
                  <h3 className="cyber-accent-text font-semibold">Notifications</h3>
                  <div className="flex gap-2">
                    {unreadCount > 0 && (
                      <Button onClick={markAllAsRead} size="sm" className="cyber-button-secondary text-xs">
                        Mark All Read
                      </Button>
                    )}
                    <Button onClick={() => setIsOpen(false)} variant="ghost" size="icon" className="h-6 w-6">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Notifications List */}
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center">
                    <Bell className="w-12 h-12 cyber-accent-text mx-auto mb-4 opacity-50" />
                    <p className="cyber-text">No notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-blue-500/10 hover:bg-blue-900/5 transition-colors ${
                        !notification.read ? "bg-blue-900/10" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="cyber-text font-semibold text-sm truncate">{notification.title}</h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></div>
                            )}
                          </div>

                          <p className="cyber-text text-xs mb-2 line-clamp-2">{notification.message}</p>

                          <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-400">
                              {new Date(notification.timestamp).toLocaleString()}
                            </span>

                            <div className="flex gap-1">
                              {!notification.read && (
                                <Button
                                  onClick={() => markAsRead(notification.id)}
                                  size="sm"
                                  className="cyber-button-secondary text-xs px-2 py-1"
                                >
                                  <CheckCircle className="w-3 h-3" />
                                </Button>
                              )}
                              <Button
                                onClick={() => removeNotification(notification.id)}
                                variant="ghost"
                                size="sm"
                                className="text-red-400 hover:text-red-300 px-2 py-1"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
