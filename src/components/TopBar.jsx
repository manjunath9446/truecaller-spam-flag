import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function TopBar({ title, onBack, transparent = false }) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) onBack()
    else navigate(-1)
  }

  return (
    <div className={transparent ? 'bg-transparent' : 'bg-white'}>
      <div className="flex items-center h-14 px-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-tc-ink hover:bg-tc-card active:bg-tc-border transition-colors focus-ring"
        >
          <ChevronLeft size={22} strokeWidth={2.25} />
        </motion.button>
        {title && (
          <h1 className="text-[15px] font-semibold text-tc-ink ml-1">{title}</h1>
        )}
      </div>
    </div>
  )
}
