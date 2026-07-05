import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function SuccessBanner({ title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="flex flex-col items-center text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
        className="w-20 h-20 rounded-full bg-tc-green-tint flex items-center justify-center mb-5"
      >
        <CheckCircle2 size={40} className="text-tc-green" strokeWidth={1.75} />
      </motion.div>
      <h2 className="text-[20px] font-bold text-tc-ink tracking-[-0.01em]">{title}</h2>
      {description && (
        <p className="text-[13.5px] text-tc-ink-soft mt-2 leading-relaxed max-w-[280px]">{description}</p>
      )}
    </motion.div>
  )
}
