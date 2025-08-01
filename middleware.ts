import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isProtectedRoute = createRouteMatcher(["/events(.*)"])

export default clerkMiddleware((auth, req) => {
  // Only protect the events route
  if (isProtectedRoute(req)) {
    try {
      auth().protect()
    } catch (error) {
      console.error("Auth protection error:", error)
      // In development, log the error but don't block
      if (process.env.NODE_ENV === "production") {
        throw error
      }
    }
  }
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
}
