"use client"

import { useAuth, useUser } from "@clerk/nextjs"

export function ClerkDebug() {
  const { isLoaded, userId, sessionId } = useAuth()
  const { user } = useUser()

  if (process.env.NODE_ENV !== "development") {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 bg-black text-white p-3 rounded text-xs max-w-sm z-50">
      <div className="font-bold mb-2">Clerk Debug Info:</div>
      <div>Auth Loaded: {isLoaded ? "✅" : "❌"}</div>
      <div>User ID: {userId || "None"}</div>
      <div>Session: {sessionId ? "✅" : "❌"}</div>
      <div>User Name: {user?.firstName || "None"}</div>
      <div>Publishable Key: {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? "✅" : "❌"}</div>
      <div className="mt-2 text-xs text-gray-300">
        Key: {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.substring(0, 20)}...
      </div>
    </div>
  )
}
