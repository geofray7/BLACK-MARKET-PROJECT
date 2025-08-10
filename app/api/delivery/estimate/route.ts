import { type NextRequest, NextResponse } from "next/server"

interface DeliveryEstimate {
  estimatedHours: number
  estimatedDate: string
  riskLevel: "low" | "medium" | "high" | "extreme"
  deliveryMethod: string
  specialInstructions: string[]
}

export async function POST(request: NextRequest) {
  try {
    const { address, items } = await request.json()

    const estimate = calculateDeliveryEstimate(address, items)

    return NextResponse.json({
      success: true,
      estimate,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to calculate delivery estimate" }, { status: 500 })
  }
}

function calculateDeliveryEstimate(address: any, items: any[]): DeliveryEstimate {
  let baseHours = 24
  let riskLevel: "low" | "medium" | "high" | "extreme" = "low"
  let deliveryMethod = "Standard Discrete Delivery"
  const specialInstructions: string[] = []

  // Location-based adjustments
  if (address.country !== "USA") {
    baseHours += 48
    specialInstructions.push("International shipping requires additional security protocols")
  }

  if (["Alaska", "Hawaii"].includes(address.state)) {
    baseHours += 24
    specialInstructions.push("Remote location delivery via encrypted drone network")
  }

  // Urban vs Rural
  const urbanAreas = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"]
  if (urbanAreas.includes(address.city)) {
    baseHours -= 6
    deliveryMethod = "Urban Stealth Network"
    specialInstructions.push("High-density area requires stealth protocols")
  } else {
    baseHours += 12
    deliveryMethod = "Rural Infiltration Route"
    specialInstructions.push("Rural delivery via underground network")
  }

  // Item-based risk assessment
  const riskKeywords = {
    extreme: ["weapon", "plasma", "virus", "teleporter"],
    high: ["neural", "brain", "memory", "chip"],
    medium: ["emotion", "synthetic", "enhancement"],
  }

  for (const item of items) {
    const itemName = item.name.toLowerCase()
    if (riskKeywords.extreme.some((keyword) => itemName.includes(keyword))) {
      riskLevel = "extreme"
      baseHours += 24
      deliveryMethod = "Maximum Security Transport"
      specialInstructions.push("Extreme risk items require military-grade security")
      break
    } else if (riskKeywords.high.some((keyword) => itemName.includes(keyword))) {
      if (riskLevel !== "extreme") riskLevel = "high"
      baseHours += 12
      specialInstructions.push("High-risk contraband requires enhanced security")
    } else if (riskKeywords.medium.some((keyword) => itemName.includes(keyword))) {
      if (!["extreme", "high"].includes(riskLevel)) riskLevel = "medium"
      baseHours += 6
      specialInstructions.push("Medium-risk items require standard security protocols")
    }
  }

  const estimatedDate = new Date()
  estimatedDate.setHours(estimatedDate.getHours() + baseHours)

  return {
    estimatedHours: baseHours,
    estimatedDate: estimatedDate.toISOString(),
    riskLevel,
    deliveryMethod,
    specialInstructions,
  }
}
