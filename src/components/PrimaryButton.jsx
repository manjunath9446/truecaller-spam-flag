import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn.js'

export default function PrimaryButton({ children, onClick, disabled = false, icon: Icon, className = '', type = 'button' }) {
  return (
    <motion.button
      type={type}
      whileTap={disabled ? {} : { scale: 0.97 }}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={cn(
        'w-full h-14 rounded-2xl flex items-center justify-center gap-2 text-[15px] font-semibold tracking-[-0.01em] transition-colors focus-ring',
        disabled
          ? 'bg-tc-border text-tc-muted cursor-not-allowed'
          : 'bg-tc-blue text-white shadow-pop active:bg-tc-blue-dark',
        className
      )}
    >
      {children}
      {Icon && <Icon size={18} strokeWidth={2.25} />}
    </motion.button>
  )
}
