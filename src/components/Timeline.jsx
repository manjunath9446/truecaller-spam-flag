import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '../utils/cn.js'

// currentIndex: index of the stage currently in progress (0-based)
export default function Timeline({ stages, currentIndex }) {
  return (
    <div className="flex flex-col">
      {stages.map((stage, index) => {
        const isComplete = index < currentIndex
        const isActive = index === currentIndex
        const isLast = index === stages.length - 1

        return (
          <div key={stage.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.08, duration: 0.3 }}
                className={cn(
                  'w-9 h-9 rounded-full flex items-center justify-center shrink-0 ring-4',
                  isComplete && 'bg-tc-green ring-tc-green-tint',
                  isActive && 'bg-tc-blue ring-tc-blue-tint',
                  !isComplete && !isActive && 'bg-tc-border ring-white'
                )}
              >
                {isComplete ? (
                  <Check size={16} className="text-white" strokeWidth={2.75} />
                ) : (
                  <div className={cn(
                    'w-2.5 h-2.5 rounded-full',
                    isActive ? 'bg-white' : 'bg-tc-muted'
                  )} />
                )}
              </motion.div>
              {!isLast && (
                <div className={cn(
                  'w-[2px] flex-1 my-1',
                  isComplete ? 'bg-tc-green' : 'bg-tc-border'
                )} style={{ minHeight: '32px' }} />
              )}
            </div>
            <div className={cn('pb-8', isLast && 'pb-1')}>
              <p className={cn(
                'text-[14.5px] font-semibold leading-tight',
                isActive ? 'text-tc-blue' : isComplete ? 'text-tc-ink' : 'text-tc-muted'
              )}>
                {stage.title}
              </p>
              <p className="text-[12.5px] text-tc-muted mt-1 leading-snug max-w-[240px]">
                {stage.description}
              </p>
              {isActive && stage.eta && (
                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-tc-blue-tint">
                  <span className="text-[11px] font-medium text-tc-blue">{stage.eta}</span>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
