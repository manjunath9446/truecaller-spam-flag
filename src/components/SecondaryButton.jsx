import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn.js'

export default function SecondaryButton({ children, onClick, icon: Icon, className = '' }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        'w-full h-14 rounded-2xl flex items-center justify-center gap-2 text-[15px] font-semibold tracking-[-0.01em] bg-white text-tc-blue border border-tc-border active:bg-tc-card transition-colors focus-ring',
        className
      )}
    >
      {children}
      {Icon && <Icon size={18} strokeWidth={2.25} />}
    </motion.button>
  )
}
