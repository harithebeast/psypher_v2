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

const tierStyles = {
  free: {
    badge: "bg-gradient-to-r from-gray-600 to-gray-700 text-gray-200 border border-gray-500/30",
    card: "tier-free",
    text: "tier-text-free",
    button: "bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600",
  },
  silver: {
    badge: "bg-gradient-to-r from-gray-400 to-gray-500 text-gray-100 border border-gray-300/40",
    card: "tier-silver",
    text: "tier-text-silver",
    button: "bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-300 hover:to-gray-400",
  },
  gold: {
    badge: "bg-gradient-to-r from-yellow-600 to-yellow-700 text-yellow-100 border border-yellow-500/40",
    card: "tier-gold",
    text: "tier-text-gold",
    button: "bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600",
  },
  platinum: {
    badge: "bg-gradient-to-r from-purple-600 to-purple-700 text-purple-100 border border-purple-500/40",
    card: "tier-platinum",
    text: "tier-text-platinum",
    button: "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600",
  },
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
  const [isDowngrading, setIsDowngrading] = useState(false)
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
          // Add elegant transition effect
          document.body.classList.add("animate-tier-upgrade")
          setTimeout(() => {
            document.body.classList.remove("animate-tier-upgrade")
          }, 800)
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

  const handleTierDowngrade = async () => {
    if (!user) return

    setIsDowngrading(true)

    try {
      const tiers: UserTier[] = ["free", "silver", "gold", "platinum"]
      const currentIndex = tiers.indexOf(currentTier)

      if (currentIndex > 0) {
        const newTier = tiers[currentIndex - 1]

        const response = await fetch("/api/downgrade-tier", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ newTier }),
        })

        if (response.ok) {
          setCurrentTier(newTier)
          // Add elegant transition effect
          document.body.classList.add("animate-tier-downgrade")
          setTimeout(() => {
            document.body.classList.remove("animate-tier-downgrade")
          }, 800)
        } else {
          console.error("Failed to downgrade tier")
        }
      }
    } catch (error) {
      console.error("Error downgrading tier:", error)
    } finally {
      setIsDowngrading(false)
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
    <div className="min-h-screen bg-black">
      {/* Elegant background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-gray-900/20 to-black/20 rounded-full blur-3xl animate-elegant-float"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-slate-800/15 to-black/15 rounded-full blur-3xl animate-elegant-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="relative z-10 dark-glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-6">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-2">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl border border-white/10">
                  <Calendar className="h-6 w-6 text-gray-300" />
                </div>
                <h1 className="text-xl font-bold luxury-text">Your Events</h1>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-400 font-medium">Current Tier:</span>
                <Badge className={`${tierStyles[currentTier].badge} px-4 py-1 font-medium`}>
                  {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}
                </Badge>
              </div>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10 ring-2 ring-gray-600",
                  },
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Elegant Tier Status */}
        <div className="mb-16">
          <Card className={`${tierStyles[currentTier].card} border-2 overflow-hidden elegant-hover`}>
            <div className="p-12">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className={`text-4xl mb-4 font-bold ${tierStyles[currentTier].text}`}>
                    Welcome{user?.firstName ? ` ${user.firstName}` : ""} to{" "}
                    {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)} Tier
                  </CardTitle>
                  <CardDescription className="text-gray-300 text-lg leading-relaxed">
                    You have access to <strong className="text-white">{accessibleEvents.length}</strong> exclusive
                    events.
                    {restrictedEvents.length > 0 &&
                      ` Upgrade to unlock ${restrictedEvents.length} more premium experiences.`}
                  </CardDescription>
                </div>
                <div className="flex space-x-4">
                  {currentTier !== "free" && (
                    <Button
                      onClick={handleTierDowngrade}
                      disabled={isDowngrading}
                      variant="outline"
                      className="dark-glass-card text-white hover:bg-white/10 border border-white/20 shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 transform hover:scale-105 px-6 py-3 text-base font-medium"
                    >
                      {isDowngrading ? (
                        <>
                          <Zap className="h-4 w-4 mr-2 animate-spin" />
                          Downgrading...
                        </>
                      ) : (
                        <>
                          <ArrowLeft className="h-4 w-4 mr-2" />
                          Downgrade Tier
                        </>
                      )}
                    </Button>
                  )}
                  {currentTier !== "platinum" && (
                    <Button
                      onClick={handleTierUpgrade}
                      disabled={isUpgrading}
                      className="dark-glass-card text-white hover:bg-white/10 border border-white/20 shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 transform hover:scale-105 px-8 py-4 text-lg font-medium"
                    >
                      {isUpgrading ? (
                        <>
                          <Zap className="h-5 w-5 mr-3 animate-spin" />
                          Upgrading...
                        </>
                      ) : (
                        <>
                          <Crown className="h-5 w-5 mr-3" />
                          Upgrade Tier
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Accessible Events */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold luxury-text mb-12 text-center">Your Exclusive Events</h2>
          {accessibleEvents.length === 0 ? (
            <Card className="dark-glass-card border border-white/10">
              <CardContent className="text-center py-20">
                <Calendar className="h-20 w-20 text-gray-500 mx-auto mb-8" />
                <p className="text-gray-400 text-xl">No events available for your current tier.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {accessibleEvents.map((event) => {
                const TierIcon = tierIcons[event.tier]
                return (
                  <Card
                    key={event.id}
                    className="dark-glass-card border border-white/10 elegant-hover group overflow-hidden"
                  >
                    <div className="relative">
                      <Image
                        src={event.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={event.title}
                        width={300}
                        height={200}
                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                      <Badge className={`absolute top-4 right-4 ${tierStyles[event.tier].badge} shadow-lg`}>
                        <TierIcon className="h-3 w-3 mr-1" />
                        {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                      </Badge>
                    </div>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl text-white group-hover:text-gray-300 transition-colors duration-300">
                        {event.title}
                      </CardTitle>
                      <CardDescription className="text-gray-400 text-sm">
                        📅 {formatDate(event.event_date)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-400 text-sm mb-8 leading-relaxed">{event.description}</p>
                      <Button
                        className={`w-full ${tierStyles[event.tier].button} text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 py-3`}
                      >
                        Reserve Your Spot
                      </Button>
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
            <h2 className="text-4xl font-bold luxury-text mb-12 text-center">Unlock Premium Experiences</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {restrictedEvents.map((event) => {
                const TierIcon = tierIcons[event.tier]
                return (
                  <Card
                    key={event.id}
                    className="dark-glass-card border border-white/10 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80 z-10 flex items-center justify-center backdrop-blur-sm">
                      <div className="text-center text-white p-8">
                        <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 border border-white/20">
                          <Lock className="h-10 w-10 text-gray-300" />
                        </div>
                        <p className="font-bold text-xl mb-3 luxury-text">
                          Upgrade to {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                        </p>
                        <p className="text-sm text-gray-400">to access this exclusive experience</p>
                      </div>
                    </div>
                    <div className="relative">
                      <Image
                        src={event.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={event.title}
                        width={300}
                        height={200}
                        className="w-full h-56 object-cover"
                      />
                      <Badge className={`absolute top-4 right-4 ${tierStyles[event.tier].badge} shadow-lg`}>
                        <TierIcon className="h-3 w-3 mr-1" />
                        {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg text-white">{event.title}</CardTitle>
                      <CardDescription className="text-sm text-gray-400">
                        📅 {formatDate(event.event_date)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>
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
