import React from 'react'
import { motion } from 'framer-motion'

export default function ProgressFooter({
  completedCount,
  totalSteps,
  activeStep,
  onFinish,
}) {
  const isFinished = completedCount === totalSteps

  // Messages matching the screenshots
  const progressMessages = [
    "Let's start with your Good name!",
    "We'll drop updates straight to your inbox.",
    "Curious what you need help with.",
    "No pressure, just your best guess!",
  ]

  // Circular progress math
  const radius = 18
  const circumference = 2 * Math.PI * radius
  const progressPercent = (completedCount / totalSteps) * 100
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference

  return (
    <div className="border-t border-black/10 pt-5 mt-6 flex items-center justify-between gap-4">
      {/* Progress Ring & Helper Message */}
      <div className="flex items-center gap-3">
        {/* SVG Progress Ring */}
        <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 44 44">
            {/* Background Circle */}
            <circle
              cx="22"
              cy="22"
              r={radius}
              className="stroke-neutral-200 fill-none"
              strokeWidth="4"
            />
            {/* Foreground Progress Circle */}
            <motion.circle
              cx="22"
              cy="22"
              r={radius}
              className="stroke-[#a3e635] fill-none"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              style={{
                strokeDasharray: circumference,
              }}
            />
          </svg>
          {/* Inner Counter Text */}
          <span className="absolute text-[10px] sm:text-xs font-bold text-black tracking-tighter">
            {completedCount}/{totalSteps}
          </span>
        </div>

        {/* Dynamic Helper Message */}
        <div className="flex flex-col">
          <span className="text-[11px] sm:text-xs font-medium text-neutral-500 leading-tight">
            {!isFinished
              ? progressMessages[Math.min(activeStep, totalSteps - 1)]
              : "All set! Let's submit."}
          </span>
        </div>
      </div>

      {/* Action Button: Finish */}
      <button
        onClick={() => {
          if (isFinished) {
            onFinish()
          }
        }}
        disabled={!isFinished}
        className={`px-6 py-2.5 rounded-[4px] font-bold text-sm border-2 border-black transition-all duration-200 cursor-pointer ${
          isFinished
            ? 'bg-[#a3e635] text-black shadow-[2px_2px_0px_0px_#0a0a0d] hover:bg-[#8fd324] hover:shadow-[3px_3px_0px_0px_#0a0a0d] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#0a0a0d]'
            : 'bg-neutral-100 text-neutral-400 border-neutral-200 cursor-not-allowed shadow-none'
        }`}
      >
        Finish
      </button>
    </div>
  )
}
