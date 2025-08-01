import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Loading() {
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

      <header className="relative z-10 dark-glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl animate-pulse border border-white/10"></div>
              <div className="w-32 h-6 bg-white/10 rounded animate-pulse"></div>
            </div>
            <div className="w-24 h-8 bg-white/10 rounded animate-pulse"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-16">
          <Card className="dark-glass-card border border-white/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-4">
                  <div className="w-80 h-10 bg-gradient-to-r from-gray-700/30 to-gray-800/30 rounded animate-pulse"></div>
                  <div className="w-96 h-6 bg-white/10 rounded animate-pulse"></div>
                </div>
                <div className="w-40 h-14 bg-white/10 rounded-xl animate-pulse"></div>
              </div>
            </CardHeader>
          </Card>
        </div>

        <div className="mb-12">
          <div className="w-64 h-10 bg-gradient-to-r from-gray-600/30 to-gray-700/30 rounded mx-auto animate-pulse"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="dark-glass-card border border-white/10 overflow-hidden">
              <div className="w-full h-56 bg-gradient-to-br from-gray-800/20 to-gray-900/20 animate-pulse"></div>
              <CardHeader>
                <div className="w-3/4 h-6 bg-white/10 rounded animate-pulse mb-3"></div>
                <div className="w-1/2 h-4 bg-white/5 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-8">
                  <div className="w-full h-4 bg-white/5 rounded animate-pulse"></div>
                  <div className="w-2/3 h-4 bg-white/5 rounded animate-pulse"></div>
                </div>
                <div className="w-full h-12 bg-gradient-to-r from-gray-700/20 to-gray-800/20 rounded animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
