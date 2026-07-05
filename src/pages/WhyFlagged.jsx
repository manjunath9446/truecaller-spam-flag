import React from 'react'
import { useNavigate } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { flagReasons } from '../data/mockData.js'

export default function WhyFlagged() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <TopBar title="Why was I flagged" />

      <div className="flex-1 px-5 pt-2 pb-4">
        <p className="text-[13px] text-tc-ink-soft leading-relaxed mb-6">
          Your status is based on a combination of signals reported by the Truecaller community. Here's what contributed to it.
        </p>

        <div className="flex flex-col gap-3">
          {flagReasons.map((reason, index) => {
            const Icon = Icons[reason.icon] || Icons.Info
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                className="flex items-start gap-3.5 p-4 rounded-xl2 bg-tc-card"
              >
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 text-tc-blue">
                  <Icon size={19} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-tc-ink leading-snug">{reason.title}</p>
                  <p className="text-[12.5px] text-tc-muted mt-1 leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-6 flex items-start gap-2.5 px-1">
          <Icons.Info size={15} className="text-tc-muted mt-0.5 shrink-0" strokeWidth={2} />
          <p className="text-[12px] text-tc-muted leading-relaxed">
            To keep this system fair for everyone, we don't share the exact scoring behind a status. If you believe it's wrong, you can appeal below.
          </p>
        </div>
      </div>

      <BottomAction>
        <PrimaryButton onClick={() => navigate('/reputation/appeal')}>
          Start Appeal
        </PrimaryButton>
      </BottomAction>
    </PageTransition>
  )
}
