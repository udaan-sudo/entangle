import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Music, Trophy, UtensilsCrossed } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-white">
          {/* Hero Headlines */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
              Fresher's Fiesta 2025
            </h1>
            <h2 className="text-xl md:text-2xl font-medium opacity-90 max-w-2xl mx-auto">
              Where new friendships spark, talents shine, and memories are made that last forever
            </h2>
          </div>

          {/* Event Details */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm md:text-base">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Calendar className="w-4 h-4" />
              <span>August 2025</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <MapPin className="w-4 h-4" />
              <span>LPU Campus</span>
            </div>
          </div>

          {/* Intro Paragraph */}
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg md:text-xl leading-relaxed opacity-95">
              Get ready for the ultimate welcome party that brings together the brightest minds and biggest hearts on
              campus! This isn't just another college event — it's your gateway to an incredible journey filled with
              competitions that'll test your skills, beats that'll move your soul, and connections that'll define your
              college experience.
            </p>
          </div>

          {/* Event Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Epic Talent Showdowns</h3>
              <p className="opacity-90">
                Code, create, compete! From hackathons to creative challenges — show off what makes you amazing
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">DJ Night Madness</h3>
              <p className="opacity-90">
                Dance till dawn with beats that'll make your heart race and moves you never knew you had
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Food Paradise</h3>
              <p className="opacity-90">
                Fuel your fun with incredible eats from campus favorites to street food that'll blow your mind
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="space-y-4">
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all duration-200"
            >
              Join the Fiesta! 🎉
            </Button>
            <p className="text-sm opacity-80">Limited spots available • Free for all LPU students</p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300/20 rounded-full blur-xl"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-pink-300/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-purple-300/20 rounded-full blur-xl"></div>
        </div>
      </div>
    </div>
  )
}
