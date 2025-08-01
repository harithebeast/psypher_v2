"use client"

import { useState } from "react"
import { useUser } from "@clerk/nextjs"
import { UserButton } from "@clerk/nextjs"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowLeft, Crown, Star, Users, Lock, Zap } from "@/components/icons"
import { type Event, type UserTier, tierHierarchy } from "@/lib/supabase"
import Image from "next/image"

interface EventsClientProps {
  userTier: UserTier
  userEvents: Event[]
  allEvents: Event[]
}

const tierColors = {
  free: "bg-gray-100 text-gray-800",
  silver: "bg-gray-200 text-gray-800",
  gold: "bg-yellow-100 text-yellow-800",
  platinum: "bg-purple-100 text-purple-800",
}

const tierIcons = {
  free: Users,
  silver: Star,
  gold: Star,
  platinum: Crown,
}

export default function EventsClient({ userTier, userEvents, allEvents }: EventsClientProps) {
  const { user } = useUser()
  const [isUpgrading, setIsUpgrading] = useState(false)
  const [currentTier, setCurrentTier] = useState(userTier)

  const handleTierUpgrade = async () => {
    if (!user) return

    setIsUpgrading(true)

    try {
      const tiers: UserTier[] = ["free", "silver", "gold", "platinum"]
      const currentIndex = tiers.indexOf(currentTier)

      if (currentIndex < tiers.length - 1) {
        const newTier = tiers[currentIndex + 1]

        const response = await fetch("/api/upgrade-tier", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ newTier }),
        })

        if (response.ok) {
          setCurrentTier(newTier)
          // Trigger a page refresh to update the user's metadata and events
          window.location.reload()
        } else {
          console.error("Failed to upgrade tier")
        }
      }
    } catch (error) {
      console.error("Error upgrading tier:", error)
    } finally {
      setIsUpgrading(false)
    }
  }

  const canAccessEvent = (eventTier: UserTier) => {
    return tierHierarchy[eventTier] <= tierHierarchy[currentTier]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const accessibleEvents = allEvents.filter((event) => canAccessEvent(event.tier))
  const restrictedEvents = allEvents.filter((event) => !canAccessEvent(event.tier))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-indigo-600" />
                <h1 className="text-lg font-semibold text-gray-900">Your Events</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Current Tier:</span>
                <Badge className={tierColors[currentTier]}>
                  {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}
                </Badge>
              </div>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8",
                  },
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tier Status and Upgrade */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">
                    Welcome{user?.firstName ? ` ${user.firstName}` : ""} to{" "}
                    {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)} Tier!
                  </CardTitle>
                  <CardDescription className="text-indigo-100">
                    You have access to {accessibleEvents.length} events.
                    {restrictedEvents.length > 0 &&
                      ` Upgrade to unlock ${restrictedEvents.length} more exclusive events!`}
                  </CardDescription>
                </div>
                {currentTier !== "platinum" && (
                  <Button
                    onClick={handleTierUpgrade}
                    disabled={isUpgrading}
                    className="bg-white text-indigo-600 hover:bg-gray-100"
                  >
                    {isUpgrading ? (
                      <>
                        <Zap className="h-4 w-4 mr-2 animate-spin" />
                        Upgrading...
                      </>
                    ) : (
                      <>
                        <Crown className="h-4 w-4 mr-2" />
                        Upgrade Tier
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Accessible Events */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Available Events</h2>
          {accessibleEvents.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No events available for your current tier.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accessibleEvents.map((event) => {
                const TierIcon = tierIcons[event.tier]
                return (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <Image
                        src={event.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={event.title}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className={`absolute top-2 right-2 ${tierColors[event.tier]}`}>
                        <TierIcon className="h-3 w-3 mr-1" />
                        {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="text-sm text-gray-600">
                        {formatDate(event.event_date)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-4">{event.description}</p>
                      <Button className="w-full">Register Now</Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

        {/* Restricted Events */}
        {restrictedEvents.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upgrade to Access These Events</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restrictedEvents.map((event) => {
                const TierIcon = tierIcons[event.tier]
                return (
                  <Card key={event.id} className="opacity-75 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gray-900 bg-opacity-50 z-10 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Lock className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">
                          Upgrade to {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                        </p>
                        <p className="text-sm">to access this event</p>
                      </div>
                    </div>
                    <div className="relative">
                      <Image
                        src={event.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={event.title}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className={`absolute top-2 right-2 ${tierColors[event.tier]}`}>
                        <TierIcon className="h-3 w-3 mr-1" />
                        {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="text-sm text-gray-600">
                        {formatDate(event.event_date)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-4">{event.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
