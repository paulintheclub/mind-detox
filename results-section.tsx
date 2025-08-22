"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CircularProgress } from "./components/circular-progress"
import { HorizontalProgress } from "./components/horizontal-progress"
import { GrowthChart } from "./components/growth-chart"
import { Brain, Heart, Moon, Zap } from "lucide-react"

export default function ResultsSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-stone-50 via-blue-50 to-emerald-50">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Results You'll Notice</h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Real improvements backed by science. See how Mind Detox transforms your daily experience.
          </p>
        </div>

        {/* Main Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Growth Chart */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <GrowthChart />
            </CardContent>
          </Card>

          {/* Success Rate Circle */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 flex items-center justify-center">
              <CircularProgress
                percentage={94}
                size={140}
                strokeWidth={10}
                label="Success Rate"
                description="Participants report significant improvement"
              />
            </CardContent>
          </Card>
        </div>

        {/* Progress Bars Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <HorizontalProgress
                percentage={87}
                label="Better Sleep Quality"
                description="Fall asleep faster and wake up refreshed"
                color="blue"
              />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <HorizontalProgress
                percentage={92}
                label="Reduced Anxiety"
                description="Feel calmer throughout the day"
                color="emerald"
              />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <HorizontalProgress
                percentage={89}
                label="Improved Focus"
                description="Better concentration and mental clarity"
                color="amber"
              />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <HorizontalProgress
                percentage={85}
                label="Increased Energy"
                description="More vitality and motivation daily"
                color="rose"
              />
            </CardContent>
          </Card>
        </div>

        {/* Key Benefits Icons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-stone-800 mb-1">Mental Clarity</h4>
            <p className="text-sm text-stone-600">Clear thinking and better decision making</p>
          </div>

          <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <Heart className="w-6 h-6 text-emerald-600" />
            </div>
            <h4 className="font-semibold text-stone-800 mb-1">Emotional Balance</h4>
            <p className="text-sm text-stone-600">Stable mood and emotional resilience</p>
          </div>

          <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <Moon className="w-6 h-6 text-indigo-600" />
            </div>
            <h4 className="font-semibold text-stone-800 mb-1">Restful Sleep</h4>
            <p className="text-sm text-stone-600">Deep, restorative sleep every night</p>
          </div>

          <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-amber-600" />
            </div>
            <h4 className="font-semibold text-stone-800 mb-1">Daily Energy</h4>
            <p className="text-sm text-stone-600">Sustained vitality throughout the day</p>
          </div>
        </div>
      </div>
    </section>
  )
}
