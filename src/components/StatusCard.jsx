import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react'
import { cn } from '../utils/cn.js'

const STATUS_MAP = {
  trusted: {
    label: 'Trusted',
    caption: 'No unusual activity detected on this number.',
    icon: ShieldCheck,
    tint: 'bg-tc-green-tint',
    text: 'text-tc-green',
    ring: 'ring-tc-green/15'
  },
  under_review: {
    label: 'Under Review',
    caption: 'Your number is being reviewed based on recent reports from other users.',
    icon: ShieldAlert,
    tint: 'bg-tc-amber-tint',
    text: 'text-tc-amber',
    ring: 'ring-tc-amber/15'
  },
  high_spam: {
    label: 'High Spam Reports',
    caption: 'This number has received a high number of spam reports from users.',
    icon: ShieldX,
    tint: 'bg-tc-red-tint',
    text: 'text-tc-red',
    ring: 'ring-tc-red/15'
  }
}

export default function StatusCard({ status = 'under_review', subtext }) {
  const config = STATUS_MAP[status] || STATUS_MAP.under_review
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cn('rounded-xl2 p-6 flex flex-col items-center text-center ring-1', config.tint, config.ring)}
    >
      <div className={cn('w-16 h-16 rounded-full flex items-center justify-center bg-white/70 mb-4', config.text)}>
        <Icon size={30} strokeWidth={2} />
      </div>
      <p className={cn('text-[20px] font-bold tracking-[-0.01em]', config.text)}>{config.label}</p>
      <p className="text-[13px] text-tc-ink-soft mt-2 leading-relaxed max-w-[280px]">
        {subtext || config.caption}
      </p>
    </motion.div>
  )
}
