import React, { useRef } from 'react'
import * as Icons from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn.js'

export default function UploadCard({ title, description, icon, uploaded = false, onUpload }) {
  const inputRef = useRef(null)
  const Icon = Icons[icon] || Icons.FileText

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleChange = (e) => {
    const file = e.target.files?.[0]
    if (file && onUpload) onUpload(file)
  }

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={cn(
        'w-full flex items-center gap-3.5 p-4 rounded-xl2 border cursor-pointer transition-colors',
        uploaded ? 'border-tc-green/30 bg-tc-green-tint' : 'border-dashed border-tc-border bg-white hover:bg-tc-card'
      )}
    >
      <input ref={inputRef} type="file" className="hidden" onChange={handleChange} accept="image/*,.pdf" />
      <div className={cn(
        'w-11 h-11 rounded-full flex items-center justify-center shrink-0',
        uploaded ? 'bg-tc-green text-white' : 'bg-tc-card text-tc-ink-soft'
      )}>
        {uploaded ? <Icons.Check size={19} strokeWidth={2.5} /> : <Icon size={19} strokeWidth={2} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-semibold text-tc-ink leading-tight">{title}</p>
        <p className="text-[12px] text-tc-muted mt-0.5 leading-snug">
          {uploaded ? 'Uploaded successfully' : description}
        </p>
      </div>
      {!uploaded && (
        <Icons.Upload size={17} className="text-tc-muted shrink-0" strokeWidth={2} />
      )}
    </motion.div>
  )
}
