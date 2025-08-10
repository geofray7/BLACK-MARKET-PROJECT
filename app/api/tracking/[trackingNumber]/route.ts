import { type NextRequest, NextResponse } from "next/server"

interface TrackingUpdate {
  timestamp: string
  status: string
  location: string
  description: string
}

const mockTrackingData: { [key: string]: TrackingUpdate[] } = {}

export async function GET(request: NextRequest, { params }: { params: { trackingNumber: string } }) {
  const trackingNumber = params.trackingNumber

  // Generate mock tracking data if it doesn't exist
  if (!mockTrackingData[trackingNumber]) {
    mockTrackingData[trackingNumber] = generateMockTracking()
  }

  return NextResponse.json({
    trackingNumber,
    updates: mockTrackingData[trackingNumber],
    currentStatus: mockTrackingData[trackingNumber][mockTrackingData[trackingNumber].length - 1],
  })
}

function generateMockTracking(): TrackingUpdate[] {
  const now = new Date()
  const updates: TrackingUpdate[] = []

  // Order confirmed
  const orderTime = new Date(now.getTime() - Math.random() * 2 * 60 * 60 * 1000)
  updates.push({
    timestamp: orderTime.toISOString(),
    status: "Order Confirmed",
    location: "Underground Facility Alpha",
    description: "Your contraband order has been confirmed and encrypted",
  })

  // Preparing
  const prepTime = new Date(orderTime.getTime() + 2 * 60 * 60 * 1000)
  updates.push({
    timestamp: prepTime.toISOString(),
    status: "Preparing Shipment",
    location: "Secure Packaging Facility",
    description: "Items being prepared with military-grade stealth packaging",
  })

  // Shipped
  const shipTime = new Date(prepTime.getTime() + 4 * 60 * 60 * 1000)
  updates.push({
    timestamp: shipTime.toISOString(),
    status: "In Transit",
    location: "Mobile Stealth Unit",
    description: "Package dispatched via encrypted delivery network",
  })

  // Random intermediate updates
  if (Math.random() > 0.5) {
    const transitTime = new Date(shipTime.getTime() + 6 * 60 * 60 * 1000)
    updates.push({
      timestamp: transitTime.toISOString(),
      status: "Security Checkpoint",
      location: "Waypoint Bravo",
      description: "Package cleared through security protocols",
    })
  }

  return updates
}
