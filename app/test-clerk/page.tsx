"use client"

import { useAuth, useUser } from "@clerk/nextjs"
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TestClerkPage() {
  const { isLoaded, userId, sessionId } = useAuth()
  const { user } = useUser()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Clerk Authentication Test</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <strong>Auth Status:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Loaded: {isLoaded ? "✅ Yes" : "❌ No"}</li>
                  <li>User ID: {userId || "None"}</li>
                  <li>Session: {sessionId ? "✅ Active" : "❌ None"}</li>
                  <li>User Name: {user?.firstName || "None"}</li>
                </ul>
              </div>
              <div>
                <strong>Environment:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Publishable Key: {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? "✅ Set" : "❌ Missing"}</li>
                  <li className="break-all">
                    Key Preview: {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.substring(0, 30)}...
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-4">
              <strong>Authentication Buttons:</strong>
              <div className="mt-2 space-x-4">
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button variant="outline">Test Sign In</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button>Test Sign Up</Button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                  <span className="ml-4 text-green-600">✅ Signed In Successfully!</span>
                </SignedIn>
              </div>
            </div>

            <div className="border-t pt-4">
              <strong>User Information:</strong>
              <SignedIn>
                <div className="mt-2 p-3 bg-green-50 rounded">
                  <p>Email: {user?.emailAddresses[0]?.emailAddress}</p>
                  <p>
                    Name: {user?.firstName} {user?.lastName}
                  </p>
                  <p>Created: {user?.createdAt?.toLocaleDateString()}</p>
                  <p>Tier: {(user?.publicMetadata?.tier as string) || "free"}</p>
                </div>
              </SignedIn>
              <SignedOut>
                <div className="mt-2 p-3 bg-gray-50 rounded">
                  <p>Please sign in to see user information</p>
                </div>
              </SignedOut>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
