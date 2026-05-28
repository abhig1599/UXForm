import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, User, ShoppingCart, DollarSign, Mail } from 'lucide-react'

export default function FormStep({
  index,
  activeStep,
  title,
  iconType,
  isCompleted,
  value,
  onChange,
  onNext,
  onStepSelect,
  placeholder,
  helperText,
  options,
  ticks,
  timelineTicks,
  budgetTicks,
}) {
  const isActive = activeStep === index
  const isLocked = index > activeStep

  // Refs for focusing inputs
  const inputRef = useRef(null)
  const [localVal, setLocalVal] = useState(value || '')
  const [error, setError] = useState('')

  // Sync local value with parent value if it changes
  useEffect(() => {
    setLocalVal(value || '')
  }, [value])

  // Autofocus active text inputs
  useEffect(() => {
    if (isActive && inputRef.current) {
      setTimeout(() => {
        inputRef.current.focus()
      }, 300)
    }
  }, [isActive])

  // Handle text submissions (Name, Email)
  const handleSubmitText = (e) => {
    if (e) e.preventDefault()

    const trimmedVal = String(localVal).trim()
    if (!trimmedVal) {
      setError('This field is required.')
      return
    }

    if (iconType === 'email') {
      // Email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(trimmedVal)) {
        setError('Please enter a valid email address.')
        return
      }
    }

    setError('')
    onChange(trimmedVal)
    onNext()
  }

  // Handle Yes/No choices
  const handleChoice = (choice) => {
    onChange(choice)
    setTimeout(() => {
      onNext()
    }, 250) // Small delay for visual feedback
  }

  // Custom slider ticks for timeline and budget
  const tTicks = timelineTicks || ['<1 mo', '1-3 mos', '3-6 mos', '6+ mos']
  const bTicks = budgetTicks || ['<$5K', '$5K-$15K', '$15K-$30K', '$30K-$60K', '$60K+']

  const getTimelineIndex = () => {
    const val = value && value.timeline ? value.timeline : ''
    const idx = tTicks.indexOf(val)
    return idx === -1 ? 1 : idx
  }

  const getBudgetIndex = () => {
    const val = value && value.budget ? value.budget : ''
    const idx = bTicks.indexOf(val)
    return idx === -1 ? 2 : idx
  }

  const handleTimelineSliderChange = (e) => {
    const tickIndex = parseInt(e.target.value, 10)
    const currentBudget = value && value.budget ? value.budget : bTicks[2]
    onChange({ timeline: tTicks[tickIndex], budget: currentBudget })
  }

  const handleBudgetSliderChange = (e) => {
    const tickIndex = parseInt(e.target.value, 10)
    const currentTimeline = value && value.timeline ? value.timeline : tTicks[1]
    onChange({ timeline: currentTimeline, budget: bTicks[tickIndex] })
  }

  const handleTimelineTickClick = (tick) => {
    const currentBudget = value && value.budget ? value.budget : bTicks[2]
    onChange({ timeline: tick, budget: currentBudget })
  }

  const handleBudgetTickClick = (tick) => {
    const currentTimeline = value && value.timeline ? value.timeline : tTicks[1]
    onChange({ timeline: currentTimeline, budget: tick })
  }

  // Render step icons
  const renderIcon = () => {
    const iconClasses = "w-5 h-5 text-[#a3e635]"
    switch (iconType) {
      case 'user':
        return <User className={iconClasses} />
      case 'cart':
        return <ShoppingCart className={iconClasses} />
      case 'dollar':
        return <DollarSign className={iconClasses} />
      case 'email':
        return <Mail className={iconClasses} />
      default:
        return <User className={iconClasses} />
    }
  }

  // Brainfish colorful content cards by step
  const cardBgs = [
    'bg-[#fef3c8]', // Saffron
    'bg-[#fae9ff]', // Lavender
    'bg-[#d2fae5]', // Mint
    'bg-[#f5d1fe]'  // Pink
  ]
  const cardBg = cardBgs[index % cardBgs.length]

  return (
    <div className="w-full">
      <AnimatePresence initial={false} mode="wait">
        {/* COMPLETED STATE: Collapsed Row */}
        {isCompleted && !isActive && (
          <motion.button
            key="completed"
            onClick={() => onStepSelect(index)}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="w-full py-3 flex items-center gap-3 text-left hover:bg-neutral-50 px-4 rounded-[4px] border border-transparent hover:border-black/5 transition-colors group cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-[#a3e635] border border-black flex items-center justify-center shrink-0 shadow-[1px_1px_0px_0px_#0a0a0d]">
              <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
            </div>
            <div className="flex items-baseline gap-2 overflow-hidden flex-wrap">
              <span className="text-sm font-medium text-neutral-400 group-hover:text-black transition-colors">
                {title}:
              </span>
              <span className="text-sm font-bold text-black truncate max-w-[280px]">
                {typeof value === 'object' && value !== null
                  ? `Timeline: ${value.timeline} | Budget: ${value.budget}`
                  : value}
              </span>
            </div>
          </motion.button>
        )}

        {/* ACTIVE STATE: Expanded Card */}
        {isActive && (
          <motion.div
            key="active"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="overflow-hidden"
          >
            <div className={`border-2 border-black rounded-[8px] p-6 shadow-[3px_3px_0px_0px_#0a0a0d] my-2.5 ${cardBg}`}>
              {/* Question Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-[4px] bg-black border border-black flex items-center justify-center shrink-0 shadow-[1.5px_1.5px_0px_0px_#0a0a0d]">
                  {renderIcon()}
                </div>
                <h3 className="font-bold text-black text-base leading-tight">
                  {title}
                </h3>
              </div>

              {/* INPUT FIELDS / CONTROLS */}
              <div className="mt-2">
                {/* 1. Name Input or Email Input */}
                {(iconType === 'user' || iconType === 'email') && (
                  <form onSubmit={handleSubmitText} className="relative w-full">
                    <div className="relative flex items-center">
                      <input
                        ref={inputRef}
                        type={iconType === 'email' ? 'email' : 'text'}
                        value={localVal}
                        onChange={(e) => {
                          setLocalVal(e.target.value)
                          if (error) setError('')
                        }}
                        placeholder={placeholder}
                        className="w-full bg-white border border-[#737373] rounded-[4px] py-3 pl-4 pr-14 text-sm font-medium text-black placeholder-neutral-400 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all duration-200"
                      />
                      <button
                        type="submit"
                        aria-label="Submit answer"
                        className="absolute right-2 w-9 h-9 rounded-[4px] bg-[#a3e635] text-black border border-black flex items-center justify-center shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-[#8fd324] hover:shadow-[2px_2px_0px_0px_#0a0a0d] transition-all duration-200 cursor-pointer group"
                      >
                        <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-red-600 font-bold mt-2 ml-1"
                      >
                        {error}
                      </motion.p>
                    )}
                  </form>
                )}

                {/* 2. Yes/No Choice Buttons */}
                {iconType === 'cart' && (
                  <div className="grid grid-cols-2 gap-4">
                    {(options || ['Yes', 'No']).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleChoice(opt)}
                        className={`py-3 rounded-[4px] font-bold text-xs sm:text-sm border-2 border-black transition-all duration-200 cursor-pointer ${value === opt
                            ? 'bg-[#a3e635] text-black shadow-[2px_2px_0px_0px_#0a0a0d]'
                            : 'bg-white text-black border-black shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-neutral-50 hover:shadow-[2px_2px_0px_0px_#0a0a0d]'
                          }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {/* 3. Slider Revenue Input */}
                {iconType === 'dollar' && (
                  <div className="py-2 px-2 flex flex-col gap-6">
                    {/* Timeline Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-xs font-bold text-black uppercase tracking-wide">Timeline</h4>
                        <span className="text-xs font-bold text-[#a3e635] bg-black px-2 py-0.5 rounded-[4px]">
                          {value && value.timeline ? value.timeline : tTicks[1]}
                        </span>
                      </div>
                      <div className="relative mb-6 mt-4">
                        <input
                          type="range"
                          min="0"
                          max={tTicks.length - 1}
                          step="1"
                          value={getTimelineIndex()}
                          onChange={handleTimelineSliderChange}
                          className="absolute inset-0 w-full h-2 appearance-none bg-transparent cursor-pointer z-20 outline-none"
                          style={{
                            WebkitAppearance: 'none',
                            MozAppearance: 'none',
                          }}
                        />
                        <div className="w-full h-2 bg-white border border-black rounded-[4px] absolute top-1/2 -translate-y-1/2 left-0 z-0"></div>
                        <div
                          className="h-2 bg-[#a3e635] border-y border-l border-black rounded-l-[4px] absolute top-1/2 -translate-y-1/2 left-0 z-10 transition-all duration-150"
                          style={{ width: `${(getTimelineIndex() / (tTicks.length - 1)) * 100}%` }}
                        ></div>
                        <div
                          className="absolute w-5.5 h-5.5 rounded-[4px] border-2 border-black bg-[#a3e635] shadow-[1px_1px_0px_0px_#0a0a0d] z-30 top-1/2 -translate-y-1/2 -ml-2.5 pointer-events-none transition-all duration-150 flex items-center justify-center"
                          style={{ left: `${(getTimelineIndex() / (tTicks.length - 1)) * 100}%` }}
                        >
                          <div className="w-1.5 h-1.5 bg-black rotate-45"></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center px-1">
                        {tTicks.map((tick, idx) => {
                          const isTickActive = idx === getTimelineIndex()
                          return (
                            <button
                              key={tick}
                              type="button"
                              onClick={() => handleTimelineTickClick(tick)}
                              className="flex flex-col items-center gap-1 focus:outline-none cursor-pointer"
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-full border border-black transition-all duration-150 ${idx <= getTimelineIndex() ? 'bg-[#a3e635] scale-110 shadow-[1px_1px_0px_0px_#0a0a0d]' : 'bg-white'
                                  }`}
                              ></span>
                              <span
                                className={`text-[12px] font-bold transition-all duration-150 ${isTickActive ? 'text-black scale-105' : 'text-neutral-500'
                                  }`}
                              >
                                {tick}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Budget Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-xs font-bold text-black uppercase tracking-wide">Budget</h4>
                        <span className="text-xs font-bold text-[#a3e635] bg-black px-2 py-0.5 rounded-[4px]">
                          {value && value.budget ? value.budget : bTicks[2]}
                        </span>
                      </div>
                      <div className="relative mb-6 mt-4">
                        <input
                          type="range"
                          min="0"
                          max={bTicks.length - 1}
                          step="1"
                          value={getBudgetIndex()}
                          onChange={handleBudgetSliderChange}
                          className="absolute inset-0 w-full h-2 appearance-none bg-transparent cursor-pointer z-20 outline-none"
                          style={{
                            WebkitAppearance: 'none',
                            MozAppearance: 'none',
                          }}
                        />
                        <div className="w-full h-2 bg-white border border-black rounded-[4px] absolute top-1/2 -translate-y-1/2 left-0 z-0"></div>
                        <div
                          className="h-2 bg-[#a3e635] border-y border-l border-black rounded-l-[4px] absolute top-1/2 -translate-y-1/2 left-0 z-10 transition-all duration-150"
                          style={{ width: `${(getBudgetIndex() / (bTicks.length - 1)) * 100}%` }}
                        ></div>
                        <div
                          className="absolute w-5.5 h-5.5 rounded-[4px] border-2 border-black bg-[#a3e635] shadow-[1px_1px_0px_0px_#0a0a0d] z-30 top-1/2 -translate-y-1/2 -ml-2.5 pointer-events-none transition-all duration-150 flex items-center justify-center"
                          style={{ left: `${(getBudgetIndex() / (bTicks.length - 1)) * 100}%` }}
                        >
                          <div className="w-1.5 h-1.5 bg-black rotate-45"></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center px-1">
                        {bTicks.map((tick, idx) => {
                          const isTickActive = idx === getBudgetIndex()
                          return (
                            <button
                              key={tick}
                              type="button"
                              onClick={() => handleBudgetTickClick(tick)}
                              className="flex flex-col items-center gap-1 focus:outline-none cursor-pointer"
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-full border border-black transition-all duration-150 ${idx <= getBudgetIndex() ? 'bg-[#a3e635] scale-110 shadow-[1px_1px_0px_0px_#0a0a0d]' : 'bg-white'
                                  }`}
                              ></span>
                              <span
                                className={`text-[12px] font-bold transition-all duration-150 ${isTickActive ? 'text-black scale-105' : 'text-neutral-500'
                                  }`}
                              >
                                {tick}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Next confirmation button */}
                    <div className="flex justify-end mt-4">
                      <button
                        onClick={() => {
                          const finalTimeline = value && value.timeline ? value.timeline : tTicks[1]
                          const finalBudget = value && value.budget ? value.budget : bTicks[2]
                          onChange({ timeline: finalTimeline, budget: finalBudget })
                          onNext()
                        }}
                        aria-label="Next step"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#a3e635] text-black font-bold text-xs border border-black shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-[#8fd324] hover:shadow-[2px_2px_0px_0px_#0a0a0d] transition-all duration-200 cursor-pointer group"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-3.5 h-3.5 text-black group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* LOCKED/INACTIVE STATE: Upcoming Row */}
        {isLocked && (
          <motion.div
            key="inactive"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="w-full py-3.5 flex items-center gap-4 text-neutral-300 select-none px-4 rounded-[4px]"
          >
            <span className="text-xs sm:text-sm font-bold bg-neutral-100 border border-neutral-200 text-neutral-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0">
              {index + 1}
            </span>
            <span className="text-sm font-bold text-neutral-400">
              {title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
