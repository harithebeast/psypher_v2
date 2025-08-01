import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Star, Crown } from "@/components/icons"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-900">EventTier</h1>
            </div>

            <div className="flex items-center space-x-4">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="ghost">Sign In</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button>Sign Up</Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Link href="/events">
                  <Button variant="ghost">View Events</Button>
                </Link>
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8",
                    },
                  }}
                />
              </SignedIn>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Exclusive Events for Every Tier</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Access premium events based on your membership level. From community meetups to exclusive galas, there's
            something special waiting for you.
          </p>

          <SignedOut>
            <div className="space-x-4">
              <SignUpButton mode="modal" afterSignUpUrl="/events" afterSignInUrl="/events">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Get Started Free
                </Button>
              </SignUpButton>
              <SignInButton mode="modal" afterSignInUrl="/events">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </SignInButton>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg max-w-2xl mx-auto">
              <p className="text-sm text-blue-800 font-medium mb-2">🎯 Getting Started</p>
              <p className="text-sm text-blue-700">
                Sign up to start with a <strong>Free</strong> tier account. Use the "Upgrade Tier" button in the events
                page to unlock more exclusive events and see the tier-based filtering in action!
              </p>
            </div>
          </SignedOut>

          <SignedIn>
            <Link href="/events">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                View Your Events
              </Button>
            </Link>
          </SignedIn>
        </div>

        {/* Tier Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="border-2 border-gray-200">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-gray-500 mx-auto mb-2" />
              <CardTitle className="text-lg">Free</CardTitle>
              <Badge variant="secondary">Community Access</Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">Join community meetups and beginner workshops</CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-400">
            <CardHeader className="text-center">
              <Star className="h-12 w-12 text-gray-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Silver</CardTitle>
              <Badge variant="secondary" className="bg-gray-200">
                Enhanced Access
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Advanced training sessions and networking events
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-400">
            <CardHeader className="text-center">
              <Star className="h-12 w-12 text-yellow-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Gold</CardTitle>
              <Badge className="bg-yellow-500 text-white">Premium Access</Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                VIP product launches and exclusive masterclasses
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-400">
            <CardHeader className="text-center">
              <Crown className="h-12 w-12 text-purple-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Platinum</CardTitle>
              <Badge className="bg-purple-600 text-white">Elite Access</Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">Executive summits and exclusive gala events</CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Choose EventTier?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-indigo-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Curated Events</h4>
              <p className="text-gray-600">Handpicked events tailored to your membership level</p>
            </div>
            <div>
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-indigo-600" />
              </div>
              <h4 className="text-lg font-semibent mb-2">Exclusive Access</h4>
              <p className="text-gray-600">Premium events available only to qualified members</p>
            </div>
            <div>
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-indigo-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Tier Benefits</h4>
              <p className="text-gray-600">Unlock more events as you upgrade your membership</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
