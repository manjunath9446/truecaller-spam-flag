import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ShieldAlert, Bell, ShieldCheck, PhoneMissed, Crown, ChevronRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import { reputationStatus, reputationSummary } from '../data/mockData.js'
export default function Home() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="flex items-center justify-between px-5 pt-6 pb-2">
        <span className="text-[20px] font-extrabold text-tc-blue tracking-[-0.02em]">truecaller</span>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-tc-ink-soft hover:bg-tc-card transition-colors focus-ring" aria-label="Notifications">
            <Bell size={19} strokeWidth={2} />
          </button>
          <div className="w-9 h-9 rounded-full bg-tc-blue-tint flex items-center justify-center text-tc-blue text-[13px] font-bold">
            A
          </div>
        </div>
      </div>

      <div className="px-5 pt-3">
        <p className="text-[22px] font-bold text-tc-ink tracking-[-0.01em]">Good afternoon, Aditya</p>
        <p className="text-[13px] text-tc-muted mt-1">Here's what's new on your account today.</p>
      </div>

      <div className="px-5 mt-6">
        <motion.button
          type="button"
          onClick={() => navigate('/reputation')}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full text-left rounded-xl2 bg-white border border-tc-border shadow-card p-5 focus-ring"
        >
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-full bg-tc-amber-tint flex items-center justify-center">
              <ShieldAlert size={22} className="text-tc-amber" strokeWidth={2} />
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-tc-amber-tint text-tc-amber">
              {reputationStatus.headline}
            </span>
          </div>
          <p className="text-[16px] font-bold text-tc-ink mt-4 tracking-[-0.01em]">Caller Reputation</p>
          <p className="text-[13px] text-tc-ink-soft mt-1.5 leading-relaxed pr-2">
            See how other users perceive your number and manage any active reviews.
          </p>
          <div className="flex items-center justify-between mt-4">
            <span className="text-[12px] text-tc-muted">Updated {reputationStatus.lastUpdated}</span>
            <span className="flex items-center gap-1 text-[13.5px] font-semibold text-tc-blue">
              Open
              <ChevronRight size={16} strokeWidth={2.5} />
            </span>
          </div>
        </motion.button>
      </div>

      <div className="px-5 mt-6">
        <p className="text-[12.5px] font-semibold text-tc-muted uppercase tracking-wide mb-3">More on your account</p>
        <div className="rounded-xl2 bg-tc-card divide-y divide-tc-border">
          <div className="flex items-center gap-3.5 p-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-tc-ink-soft shrink-0">
              <PhoneMissed size={18} strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-tc-ink">Call Blocking</p>
              <p className="text-[12px] text-tc-muted">128 spam calls blocked this month</p>
            </div>
            <ChevronRight size={16} className="text-tc-muted shrink-0" />
          </div>
          <div className="flex items-center gap-3.5 p-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-tc-ink-soft shrink-0">
              <Crown size={18} strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-tc-ink">Truecaller Premium</p>
              <p className="text-[12px] text-tc-muted">Unlock advanced call protection</p>
            </div>
            <ChevronRight size={16} className="text-tc-muted shrink-0" />
          </div>
          <div className="flex items-center gap-3.5 p-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-tc-ink-soft shrink-0">
              <ShieldCheck size={18} strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-tc-ink">Privacy Center</p>
              <p className="text-[12px] text-tc-muted">Manage your data and permissions</p>
            </div>
            <ChevronRight size={16} className="text-tc-muted shrink-0" />
          </div>
        </div>
      </div>

      <div className="flex-1" />
      <div className="px-5 pb-8 pt-4">
        <p className="text-[11px] text-tc-muted text-center">Truecaller keeps your number's reputation fair and transparent.</p>
      </div>
    </PageTransition>
  )
}
