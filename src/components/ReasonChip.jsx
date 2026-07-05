import React from 'react'
import * as Icons from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn.js'

export default function ReasonChip({ title, description, icon, selected = false, onClick }) {
  const Icon = Icons[icon] || Icons.Info

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'w-full flex items-start gap-3.5 p-4 rounded-xl2 border text-left transition-colors focus-ring',
        selected
          ? 'border-tc-blue bg-tc-blue-tint'
          : 'border-tc-border bg-white hover:bg-tc-card'
      )}
    >
      <div className={cn(
        'w-11 h-11 rounded-full flex items-center justify-center shrink-0',
        selected ? 'bg-tc-blue text-white' : 'bg-tc-card text-tc-ink-soft'
      )}>
        <Icon size={19} strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[14.5px] font-semibold text-tc-ink leading-tight">{title}</p>
        {description && (
          <p className="text-[12.5px] text-tc-muted mt-1 leading-snug">{description}</p>
        )}
      </div>
      <div className={cn(
        'w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center',
        selected ? 'border-tc-blue bg-tc-blue' : 'border-tc-border'
      )}>
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </motion.button>
  )
}
