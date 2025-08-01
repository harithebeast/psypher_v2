import { auth, currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { getEventsForTier, getAllEvents } from "@/lib/supabase"
import { getUserTier } from "@/lib/clerk-utils"
import EventsClient from "./events-client"

// Force dynamic rendering since this page uses authentication
export const dynamic = 'force-dynamic'

export default async function EventsPage() {
  try {
    const { userId } = await auth()
    const user = await currentUser()

    if (!userId || !user) {
      // For testing without authentication, use default values
      const userTier = "free" as const
      const userEvents = await getEventsForTier(userTier)
      const allEvents = await getAllEvents()

      return <EventsClient userTier={userTier} userEvents={userEvents} allEvents={allEvents} />
    }

    const userTier = await getUserTier()
    const userEvents = await getEventsForTier(userTier)
    const allEvents = await getAllEvents()

    return <EventsClient userTier={userTier} userEvents={userEvents} allEvents={allEvents} />
  } catch (error) {
    console.error("Error in events page:", error)
    // For testing without authentication, use default values
    const userTier = "free" as const
    const userEvents = await getEventsForTier(userTier)
    const allEvents = await getAllEvents()

    return <EventsClient userTier={userTier} userEvents={userEvents} allEvents={allEvents} />
  }
}
