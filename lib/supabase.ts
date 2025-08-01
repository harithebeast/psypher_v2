import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Event = {
  id: string
  title: string
  description: string
  event_date: string
  image_url: string
  tier: "free" | "silver" | "gold" | "platinum"
}

export type UserTier = "free" | "silver" | "gold" | "platinum"

export const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  silver: 1,
  gold: 2,
  platinum: 3,
}

// Mock data for demo purposes since we're using the connected database
const mockEvents: Event[] = [
  {
    id: "1",
    title: "Community Meetup",
    description: "Join our monthly community gathering to network and share ideas with fellow members.",
    event_date: "2025-02-15T18:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "free",
  },
  {
    id: "2",
    title: "Beginner Workshop",
    description: "Learn the basics in this introductory workshop designed for newcomers to our platform.",
    event_date: "2025-02-20T14:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "free",
  },
  {
    id: "3",
    title: "Advanced Training Session",
    description: "Deep dive into advanced techniques and strategies with our expert instructors.",
    event_date: "2025-02-25T16:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "silver",
  },
  {
    id: "4",
    title: "Silver Member Networking",
    description: "Exclusive networking event for Silver tier members and above.",
    event_date: "2025-03-01T19:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "silver",
  },
  {
    id: "5",
    title: "VIP Product Launch",
    description: "Be among the first to experience our latest product features at this exclusive launch event.",
    event_date: "2025-03-05T17:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "gold",
  },
  {
    id: "6",
    title: "Gold Masterclass",
    description: "Intensive masterclass session with industry leaders, available only to Gold and Platinum members.",
    event_date: "2025-03-10T15:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "gold",
  },
  {
    id: "7",
    title: "Executive Summit",
    description: "Annual executive summit featuring keynote speakers and strategic planning sessions.",
    event_date: "2025-03-15T09:00:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "platinum",
  },
  {
    id: "8",
    title: "Platinum Gala",
    description: "Exclusive gala dinner for our most valued Platinum members with special entertainment.",
    event_date: "2025-03-20T18:30:00Z",
    image_url: "/placeholder.svg?height=200&width=300",
    tier: "platinum",
  },
]

export async function getEventsForTier(userTier: UserTier): Promise<Event[]> {
  // For demo purposes, we'll use mock data
  // In production, this would query your Supabase database
  const userTierLevel = tierHierarchy[userTier]
  return mockEvents.filter((event) => tierHierarchy[event.tier] <= userTierLevel)
}

export async function getAllEvents(): Promise<Event[]> {
  // For demo purposes, we'll use mock data
  // In production, this would query your Supabase database
  return mockEvents
}

export async function getUserTier(): Promise<UserTier> {
  return "free"
}
