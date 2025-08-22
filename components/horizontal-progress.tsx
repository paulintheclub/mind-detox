"use client"

import { useCounterAnimation } from "../hooks/use-counter-animation"

interface HorizontalProgressProps {
  percentage: number
  label: string
  description: string
  color?: "emerald" | "blue" | "rose" | "amber"
}

export function HorizontalProgress({ percentage, label, description, color = "emerald" }: HorizontalProgressProps) {
  const animatedPercentage = useCounterAnimation(percentage, 2000)

  const colorClasses = {
    emerald: "from-emerald-400 to-emerald-600",
    blue: "from-blue-400 to-blue-600",
    rose: "from-rose-400 to-rose-600",
    amber: "from-amber-400 to-amber-600",
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-semibold text-stone-800 text-sm">{label}</div>
          <div className="text-xs text-stone-600">{description}</div>
        </div>
        <div className="text-lg font-bold text-stone-800">{animatedPercentage}%</div>
      </div>

      <div className="w-full bg-stone-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-2000 ease-out shadow-sm`}
          style={{ width: `${animatedPercentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${percentage}%`}
        />
      </div>
    </div>
  )
}
