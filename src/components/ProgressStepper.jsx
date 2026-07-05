import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn.js'

export default function ProgressStepper({ steps, currentStep }) {
  return (
    <div className="flex items-center gap-2 px-1">
      {steps.map((step, index) => {
        const isDone = index < currentStep
        const isActive = index === currentStep
        return (
          <div key={step} className="flex-1 flex flex-col gap-1.5">
            <div className="h-1.5 rounded-full bg-tc-border overflow-hidden">
              <motion.div
                initial={{ width: isDone || isActive ? '0%' : '0%' }}
                animate={{ width: isDone ? '100%' : isActive ? '55%' : '0%' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full bg-tc-blue"
              />
            </div>
            <span className={cn(
              'text-[10.5px] font-medium truncate',
              isActive ? 'text-tc-blue' : isDone ? 'text-tc-ink-soft' : 'text-tc-muted'
            )}>
              {step}
            </span>
          </div>
        )
      })}
    </div>
  )
}
