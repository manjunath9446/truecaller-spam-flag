import React from 'react'
import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import ProgressStepper from '../components/ProgressStepper.jsx'
import ReasonChip from '../components/ReasonChip.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { appealReasons } from '../data/mockData.js'
import { useAppealState } from '../hooks/useAppealState.jsx'

export default function Appeal() {
  const navigate = useNavigate()
  const { reasonId, setReasonId } = useAppealState()

  return (
    <PageTransition>
      <TopBar title="Appeal" />

      <div className="px-5 pt-1 pb-4">
        <ProgressStepper steps={['Reason', 'Evidence', 'Review']} currentStep={0} />
      </div>

      <div className="flex-1 px-5 pb-4">
        <p className="text-[19px] font-bold text-tc-ink tracking-[-0.01em]">What best describes this number?</p>
        <p className="text-[13px] text-tc-muted mt-1.5 mb-5">
          This helps us route your appeal to the right review process.
        </p>

        <div className="flex flex-col gap-3">
          {appealReasons.map((reason) => (
            <ReasonChip
              key={reason.id}
              title={reason.title}
              description={reason.description}
              icon={reason.icon}
              selected={reasonId === reason.id}
              onClick={() => setReasonId(reason.id)}
            />
          ))}
        </div>
      </div>

      <BottomAction>
        <PrimaryButton
          disabled={!reasonId}
          onClick={() => navigate('/reputation/appeal/evidence')}
        >
          Continue
        </PrimaryButton>
      </BottomAction>
    </PageTransition>
  )
}
