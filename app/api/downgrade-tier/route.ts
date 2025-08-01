import { auth, currentUser } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    const user = await currentUser()

    if (!userId || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { newTier } = await request.json()

    const validTiers = ["free", "silver", "gold", "platinum"]
    if (!validTiers.includes(newTier)) {
      return NextResponse.json({ error: "Invalid tier" }, { status: 400 })
    }

    // Update user metadata using Clerk's REST API
    const response = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${process.env.CLERK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        public_metadata: {
          ...user.publicMetadata,
          tier: newTier,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Clerk API error:", errorData)
      throw new Error("Failed to update user metadata")
    }

    return NextResponse.json({ success: true, tier: newTier })
  } catch (error) {
    console.error("Error updating tier:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
} 