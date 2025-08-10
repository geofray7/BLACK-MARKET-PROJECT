import { type NextRequest, NextResponse } from "next/server"

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface DeliveryAddress {
  fullName: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  deliveryInstructions?: string
}

interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  address: DeliveryAddress
  status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered"
  estimatedDelivery: string
  trackingNumber: string
  createdAt: string
  paymentMethod: "bitcoin" | "crypto"
  riskLevel: "low" | "medium" | "high" | "extreme"
}

// Mock database - in production, use a real database
const orders: Order[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, address, userId } = body

    // Calculate delivery time based on location and risk level
    const deliveryTime = calculateDeliveryTime(address, items)
    const riskLevel = calculateRiskLevel(items)

    const order: Order = {
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      items,
      total: items.reduce((sum: number, item: OrderItem) => sum + item.price * item.quantity, 0),
      address,
      status: "pending",
      estimatedDelivery: deliveryTime,
      trackingNumber: `BMB-${Math.random().toString(36).substr(2, 12).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      paymentMethod: "bitcoin",
      riskLevel,
    }

    orders.push(order)

    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    return NextResponse.json({
      success: true,
      order,
      message: "Order placed successfully. Prepare for discrete delivery.",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Order processing failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")
  const orderId = searchParams.get("orderId")

  if (orderId) {
    const order = orders.find((o) => o.id === orderId)
    return NextResponse.json({ order })
  }

  if (userId) {
    const userOrders = orders.filter((o) => o.userId === userId)
    return NextResponse.json({ orders: userOrders })
  }

  return NextResponse.json({ orders })
}

function calculateDeliveryTime(address: DeliveryAddress, items: OrderItem[]): string {
  const baseHours = 24
  let additionalHours = 0

  // Add time based on location (mock logic)
  if (address.country !== "USA") additionalHours += 48
  if (address.state === "Alaska" || address.state === "Hawaii") additionalHours += 24

  // Add time based on item risk level
  const hasHighRiskItems = items.some(
    (item) =>
      item.name.toLowerCase().includes("weapon") ||
      item.name.toLowerCase().includes("neural") ||
      item.name.toLowerCase().includes("plasma"),
  )

  if (hasHighRiskItems) additionalHours += 12

  const deliveryDate = new Date()
  deliveryDate.setHours(deliveryDate.getHours() + baseHours + additionalHours)

  return deliveryDate.toISOString()
}

function calculateRiskLevel(items: OrderItem[]): "low" | "medium" | "high" | "extreme" {
  const riskKeywords = {
    extreme: ["weapon", "plasma", "virus", "teleporter"],
    high: ["neural", "brain", "memory", "chip"],
    medium: ["emotion", "synthetic", "enhancement"],
    low: [],
  }

  for (const item of items) {
    const itemName = item.name.toLowerCase()
    if (riskKeywords.extreme.some((keyword) => itemName.includes(keyword))) return "extreme"
    if (riskKeywords.high.some((keyword) => itemName.includes(keyword))) return "high"
    if (riskKeywords.medium.some((keyword) => itemName.includes(keyword))) return "medium"
  }

  return "low"
}
