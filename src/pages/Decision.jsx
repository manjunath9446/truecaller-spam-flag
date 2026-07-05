import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, XCircle, Clock3 } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import SecondaryButton from '../components/SecondaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { cn } from '../utils/cn.js'

export default function Decision() {
  const navigate = useNavigate()
  const [outcome, setOutcome] = useState('approved') // 'approved' | 'rejected'

  return (
    <PageTransition>
      <TopBar title="Decision" />

      <div className="px-5 pt-1">
        <div className="flex p-1 rounded-full bg-tc-card">
          <button
            onClick={() => setOutcome('approved')}
            className={cn(
              'flex-1 h-9 rounded-full text-[12.5px] font-semibold transition-colors',
              outcome === 'approved' ? 'bg-white text-tc-ink shadow-soft' : 'text-tc-muted'
            )}
          >
            Preview: Approved
          </button>
          <button
            onClick={() => setOutcome('rejected')}
            className={cn(
              'flex-1 h-9 rounded-full text-[12.5px] font-semibold transition-colors',
              outcome === 'rejected' ? 'bg-white text-tc-ink shadow-soft' : 'text-tc-muted'
            )}
          >
            Preview: Rejected
          </button>
        </div>
      </div>

      <div className="flex-1 px-5 pt-6 pb-4">
        {outcome === 'approved' ? (
          <motion.div
            key="approved"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 rounded-full bg-tc-green-tint flex items-center justify-center mb-5">
              <CheckCircle2 size={40} className="text-tc-green" strokeWidth={1.75} />
            </div>
            <h2 className="text-[20px] font-bold text-tc-ink tracking-[-0.01em]">Spam label removed</h2>
            <p className="text-[13.5px] text-tc-ink-soft mt-2 leading-relaxed max-w-[280px]">
              Based on the evidence you provided, we've confirmed this number doesn't match the reported activity. Your status has been updated.
            </p>
            <div className="w-full rounded-xl2 bg-tc-green-tint px-4 py-3.5 mt-6 flex items-center justify-between">
              <span className="text-[12.5px] text-tc-green font-medium">New status</span>
              <span className="text-[13px] font-bold text-tc-green">Trusted</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="rejected"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 rounded-full bg-tc-red-tint flex items-center justify-center mb-5">
              <XCircle size={40} className="text-tc-red" strokeWidth={1.75} />
            </div>
            <h2 className="text-[20px] font-bold text-tc-ink tracking-[-0.01em]">Appeal not approved</h2>
            <p className="text-[13.5px] text-tc-ink-soft mt-2 leading-relaxed max-w-[280px]">
              The evidence provided didn't sufficiently address the reported activity on this number. Your current status remains unchanged.
            </p>
            <div className="w-full rounded-xl2 bg-tc-card px-4 py-3.5 mt-6 flex items-center gap-2.5">
              <Clock3 size={16} className="text-tc-muted shrink-0" strokeWidth={2} />
              <p className="text-[12.5px] text-tc-ink-soft text-left">
                You can submit a new appeal after <span className="font-semibold text-tc-ink">14 days</span>, with any additional evidence.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <BottomAction>
        {outcome === 'approved' ? (
          <PrimaryButton onClick={() => navigate('/reputation')}>
            Back to Reputation
          </PrimaryButton>
        ) : (
          <div className="flex flex-col gap-3">
            <SecondaryButton onClick={() => navigate('/reputation')}>
              Back to Reputation
            </SecondaryButton>
            <PrimaryButton disabled>
              Reappeal available in 14 days
            </PrimaryButton>
          </div>
        )}
      </BottomAction>
    </PageTransition>
  )
}
