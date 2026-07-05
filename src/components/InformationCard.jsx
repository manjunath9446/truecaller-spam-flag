import React from 'react'
import * as Icons from 'lucide-react'

export function InformationRow({ label, value, valueClassName = '' }) {
  return (
    <div className="flex items-center justify-between py-3.5">
      <span className="text-[13px] text-tc-muted">{label}</span>
      <span className={`text-[13px] font-medium text-tc-ink ${valueClassName}`}>{value}</span>
    </div>
  )
}

export function IconTile({ icon, tint = 'bg-tc-blue-tint', text = 'text-tc-blue' }) {
  const Icon = Icons[icon] || Icons.Info
  return (
    <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${tint} ${text}`}>
      <Icon size={20} strokeWidth={2} />
    </div>
  )
}

export default function InformationCard({ children }) {
  return (
    <div className="rounded-xl2 bg-tc-card px-4 divide-y divide-tc-border">
      {children}
    </div>
  )
}
