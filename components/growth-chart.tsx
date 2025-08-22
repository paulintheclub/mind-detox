"use client"

import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { day: "Day 1", wellbeing: 30, stress: 70 },
  { day: "Day 3", wellbeing: 45, stress: 60 },
  { day: "Day 7", wellbeing: 65, stress: 45 },
  { day: "Day 10", wellbeing: 78, stress: 35 },
  { day: "Day 14", wellbeing: 92, stress: 20 },
]

export function GrowthChart() {
  const [animate, setAnimate] = useState(true)

  return (
    <div className="space-y-4 relative">
      <div className="flex justify-between items-start">
        <div className="text-center">
          <h3 className="font-semibold text-stone-800 text-lg mb-1">Vaša cesta pokroku</h3>
          <p className="text-sm text-stone-600">Zlepšenie pohody za 14 dní</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-emerald-500">94%</div>
          <p className="text-xs text-stone-500">Miera úspešnosti</p>
        </div>
      </div>

      <ChartContainer
        config={{
          wellbeing: {
            label: "Skóre pohody",
            color: "rgb(16 185 129)", // emerald-500
          },
          stress: {
            label: "Úroveň stresu",
            color: "rgb(239 68 68)", // red-500
          },
        }}
        className="h-[200px] w-full "
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 20 }}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "rgb(120 113 108)" }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "rgb(120 113 108)" }}
              domain={[0, 100]}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="wellbeing"
              stroke="var(--color-wellbeing)"
              strokeWidth={3}
              dot={{ fill: "var(--color-wellbeing)", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "var(--color-wellbeing)", strokeWidth: 2 }}
              isAnimationActive={animate}
              onAnimationEnd={() => setAnimate(false)}
            />
            <Line
              type="monotone"
              dataKey="stress"
              stroke="var(--color-stress)"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ fill: "var(--color-stress)", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "var(--color-stress)", strokeWidth: 2 }}
              isAnimationActive={animate}
              onAnimationEnd={() => setAnimate(false)}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>

      <div className="flex justify-center space-x-6 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <span className="text-stone-600">Skóre pohody</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 bg-red-500"></div>
          <span className="text-stone-600">Úroveň stresu</span>
        </div>
      </div>
    </div>
  )
}
