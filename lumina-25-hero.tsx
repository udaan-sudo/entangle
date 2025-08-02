"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Bike, Mic, Music, Star, Zap } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-60 right-20 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-pink-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center text-white">
          {/* Event Badge */}
          <div className="mb-6">
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-4 py-2 text-sm">
              ORGANIZED BY UNTANGLE
            </Badge>
          </div>

          {/* Hero Headlines */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-cyan-300 via-yellow-300 to-pink-300 bg-clip-text text-transparent leading-tight">
              LUMINA'25
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-yellow-300">The Most Awaited Freshmen Event</h2>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Get ready to light up your college journey - The most awaited Freshmen event.
            </p>
          </div>

          {/* Event Details */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <Calendar className="w-5 h-5 text-cyan-300" />
              <span className="font-semibold">Sept 2-4, 2025</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <MapPin className="w-5 h-5 text-pink-300" />
              <span className="font-semibold">LPU Campus</span>
            </div>
          </div>

          {/* Intro Paragraph */}
          <div className="max-w-4xl mx-auto mb-14">
            <p className="text-xl md:text-2xl leading-relaxed font-medium">
              Three days of pure adrenaline, non-stop laughs, and beats that'll make your heart race! We're bringing you
              death-defying stunts, comedy that'll have you crying with laughter, and live music that'll be stuck in
              your head for weeks. This isn't just an event — it's your initiation into the LPU legend.
            </p>
          </div>

          {/* Event Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mb-14 max-w-6xl mx-auto">
            {/* Moto Show */}
            <div className="group bg-gradient-to-br from-orange-500/20 to-red-600/20 backdrop-blur-sm rounded-3xl p-8 border border-orange-400/30 hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <Bike className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-300">Moto Madness</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Watch riders defy gravity with insane stunts and feel the roar of engines that'll shake your soul. Pure
                adrenaline, zero limits!
              </p>
            </div>

            {/* Comedy Night */}
            <div className="group bg-gradient-to-br from-yellow-500/20 to-orange-600/20 backdrop-blur-sm rounded-3xl p-8 border border-yellow-400/30 hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <Mic className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-300">Live Standup Comedy</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Get ready to laugh until your cheeks hurt with stand-up that's raw, relatable, and absolutely hilarious.
                Warning: side effects include sore abs!
              </p>
            </div>

            {/* Live Band */}
            <div className="group bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-8 border border-purple-400/30 hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <Music className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-purple-300">Live Band Blast</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Feel the bass drop and vocals soar with live performances that'll turn the campus into your personal
                concert hall. Bring your voice for the sing-alongs!
              </p>
            </div>
          </div>

          {/* Ticket Pricing */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 flex-1 max-w-sm">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-cyan-400" />
                <h4 className="text-xl font-bold">General Access</h4>
              </div>
              <div className="text-3xl font-black text-cyan-300 mb-2">₹250</div>
              <p className="text-sm opacity-80">Full event access + memories for life</p>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-yellow-400/50 flex-1 max-w-sm relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-yellow-400 text-black font-bold px-3 py-1">
                  <Star className="w-3 h-3 mr-1" />
                  POPULAR
                </Badge>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-yellow-400" />
                <h4 className="text-xl font-bold">VIP Access</h4>
              </div>
              <div className="text-3xl font-black text-yellow-300 mb-2">₹500</div>
              <p className="text-sm opacity-80">Premium seating + exclusive perks + bragging rights</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xl px-10 py-6 rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all duration-200"
                onClick={() => window.open("https://docs.google.com/forms/d/1fSE-ZK8dN7944jTz8OfKntztzSHLIYVzA4hdcqvU-Gc/edit", "_blank")}
              >
                Grab Your Pass Now! 🎫
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black text-xl px-10 py-6 rounded-full font-bold transition-all duration-200 bg-transparent"
                onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLSd8MIGTgQC4_BYwBBUmC4KYt7oTuqimXgmr04nFp-ZqaBNl_w/viewform?usp=header", "_blank")}
              >
                Go VIP or Go Home! ⭐
              </Button>
            </div>
            <p className="text-sm opacity-70">
              Limited passes available • Early bird gets the best seats • No FOMO allowed
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
