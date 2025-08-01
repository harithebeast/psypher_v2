import { currentUser } from "@clerk/nextjs/server"

export type UserTier = "free" | "silver" | "gold" | "platinum"

export async function getUserTier(): Promise<UserTier> {
  try {
    const user = await currentUser()

    if (!user) {
      return "free"
    }

    const tier = user.publicMetadata?.tier as UserTier
    return tier || "free"
  } catch (error) {
    console.error("Error getting user tier:", error)
    return "free"
  }
}

export async function getCurrentUser() {
  try {
    return await currentUser()
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}
