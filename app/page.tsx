import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Star, Crown } from "@/components/icons"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Elegant background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-gray-800/20 to-gray-900/20 rounded-full blur-3xl animate-elegant-float"></div>
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-slate-700/15 to-slate-800/15 rounded-full blur-3xl animate-elegant-float"
          style={{ animationDelay: "3s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-900/10 to-black/10 rounded-full blur-3xl animate-elegant-float"
          style={{ animationDelay: "6s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="relative z-10 dark-glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl border border-white/10">
                <Calendar className="h-7 w-7 text-gray-300" />
              </div>
              <h1 className="text-2xl font-bold luxury-text">EventTier</h1>
            </div>

            <div className="flex items-center space-x-6">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button
                    variant="ghost"
                    className="text-gray-300 hover:text-white hover:bg-white/5 border border-white/10 px-6 py-2"
                  >
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white border border-white/20 shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 px-6 py-2">
                    Sign Up
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Link href="/events">
                  <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/5">
                    View Events
                  </Button>
                </Link>
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10 ring-2 ring-gray-600",
                    },
                  }}
                />
              </SignedIn>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-24">
          <div className="mb-12">
            <h2 className="text-7xl font-bold text-white mb-8 leading-tight">
              Exclusive Events for
              <span className="block luxury-text mt-4">Every Tier</span>
            </h2>
            <p className="text-xl text-gray-400 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience premium events curated for your membership level. From intimate gatherings to exclusive galas,
              each tier unlocks a new level of sophistication and access.
            </p>
          </div>

          <SignedOut>
            <div className="space-x-8 mb-16">
              <SignUpButton mode="modal" afterSignUpUrl="/events" afterSignInUrl="/events">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white border border-white/20 shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 transform hover:scale-105 px-10 py-4 text-lg font-medium"
                >
                  Begin Your Journey
                </Button>
              </SignUpButton>
              <SignInButton mode="modal" afterSignInUrl="/events">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/20 text-gray-300 hover:text-white hover:bg-white/5 backdrop-blur-sm px-10 py-4 text-lg font-medium bg-transparent"
                >
                  Sign In
                </Button>
              </SignInButton>
            </div>
            <div className="dark-glass-card p-8 rounded-3xl max-w-3xl mx-auto border border-white/10">
              <p className="text-gray-300 font-medium mb-3">✨ Discover Elegance</p>
              <p className="text-gray-400 leading-relaxed">
                Start with a <strong className="text-gray-200">Free</strong> tier membership and experience the seamless
                upgrade journey. Each tier unlocks new levels of exclusivity and sophistication.
              </p>
            </div>
          </SignedOut>

          <SignedIn>
            <Link href="/events">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white border border-white/20 shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 transform hover:scale-105 px-10 py-4 text-lg font-medium"
              >
                Enter Your Events
              </Button>
            </Link>
          </SignedIn>
        </div>

        {/* Elegant Tier Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <Card className="tier-free elegant-hover group">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-6 p-5 bg-gradient-to-br from-gray-600 to-gray-700 rounded-3xl w-fit group-hover:scale-110 transition-transform duration-500 border border-white/10">
                <Users className="h-10 w-10 text-gray-300" />
              </div>
              <CardTitle className="text-2xl tier-text-free font-bold">Free</CardTitle>
              <Badge variant="secondary" className="bg-gray-700/50 text-gray-300 border border-gray-600/50 mt-2">
                Community Access
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-400 leading-relaxed">
                Begin your journey with community meetups and foundational workshops
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="tier-silver elegant-hover group animate-subtle-glow">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-6 p-5 bg-gradient-to-br from-gray-400 to-gray-500 rounded-3xl w-fit group-hover:scale-110 transition-transform duration-500 border border-white/20">
                <Star className="h-10 w-10 text-gray-200" />
              </div>
              <CardTitle className="text-2xl tier-text-silver font-bold">Silver</CardTitle>
              <Badge className="bg-gray-400/20 text-gray-200 border border-gray-300/30 mt-2">Enhanced Access</Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-400 leading-relaxed">
                Elevate your experience with advanced training and exclusive networking
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="tier-gold elegant-hover group animate-subtle-glow" style={{ animationDelay: "1s" }}>
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-6 p-5 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-3xl w-fit group-hover:scale-110 transition-transform duration-500 border border-yellow-500/30">
                <Star className="h-10 w-10 text-yellow-200" />
              </div>
              <CardTitle className="text-2xl tier-text-gold font-bold">Gold</CardTitle>
              <Badge className="bg-gradient-to-r from-yellow-600/30 to-yellow-700/30 text-yellow-200 border border-yellow-500/40 mt-2">
                Premium Access
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-400 leading-relaxed">
                Unlock VIP launches and masterclasses with industry leaders
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="tier-platinum elegant-hover group animate-subtle-glow" style={{ animationDelay: "2s" }}>
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-6 p-5 bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl w-fit group-hover:scale-110 transition-transform duration-500 border border-purple-500/40">
                <Crown className="h-10 w-10 text-purple-200" />
              </div>
              <CardTitle className="text-2xl tier-text-platinum font-bold">Platinum</CardTitle>
              <Badge className="bg-gradient-to-r from-purple-600/30 to-purple-700/30 text-purple-200 border border-purple-500/40 mt-2">
                Elite Access
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center text-gray-400 leading-relaxed">
                Experience the pinnacle with executive summits and exclusive galas
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Elegant Features */}
        <div className="text-center">
          <h3 className="text-4xl font-bold luxury-text mb-16">The EventTier Experience</h3>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="group">
              <div className="dark-glass-card p-10 rounded-3xl border border-white/10 elegant-hover">
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <Calendar className="h-12 w-12 text-gray-300" />
                </div>
                <h4 className="text-2xl font-bold mb-6 text-white">Curated Excellence</h4>
                <p className="text-gray-400 leading-relaxed">
                  Meticulously selected events that match your tier's sophistication and exclusivity
                </p>
              </div>
            </div>
            <div className="group">
              <div className="dark-glass-card p-10 rounded-3xl border border-white/10 elegant-hover">
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <Users className="h-12 w-12 text-gray-300" />
                </div>
                <h4 className="text-2xl font-bold mb-6 text-white">Exclusive Access</h4>
                <p className="text-gray-400 leading-relaxed">
                  Premium experiences reserved for qualified members with verified credentials
                </p>
              </div>
            </div>
            <div className="group">
              <div className="dark-glass-card p-10 rounded-3xl border border-white/10 elegant-hover">
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <Star className="h-12 w-12 text-gray-300" />
                </div>
                <h4 className="text-2xl font-bold mb-6 text-white">Seamless Progression</h4>
                <p className="text-gray-400 leading-relaxed">
                  Elegant tier upgrades that unlock new levels of luxury and exclusivity
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
