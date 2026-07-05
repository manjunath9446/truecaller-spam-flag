import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LifeBuoy } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import Timeline from '../components/Timeline.jsx'
import SecondaryButton from '../components/SecondaryButton.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { trackerStages } from '../data/mockData.js'
import { useAppealState } from '../hooks/useAppealState.jsx'

const stagesWithEta = trackerStages.map((stage) =>
  stage.id === 'review' ? { ...stage, eta: 'Expected within 2 days' } : stage
)

export default function AppealTracker() {
  const navigate = useNavigate()
  const { referenceId } = useAppealState()
  const currentIndex = 2 // Human Review in progress

  return (
    <PageTransition>
      <TopBar title="Appeal Tracker" />

      <div className="flex-1 px-5 pt-2 pb-4">
        <div className="rounded-xl2 bg-tc-card px-4 py-3.5 flex items-center justify-between mb-6">
          <span className="text-[12.5px] text-tc-muted">Reference ID</span>
          <span className="text-[13px] font-semibold text-tc-ink">{referenceId || 'TC-AP-XXXXX'}</span>
        </div>

        <Timeline stages={stagesWithEta} currentIndex={currentIndex} />
      </div>

      <BottomAction>
        <div className="flex flex-col gap-3">
          <SecondaryButton icon={LifeBuoy}>
            Contact Support
          </SecondaryButton>
          <PrimaryButton onClick={() => navigate('/reputation/appeal/decision')}>
            View Decision (Demo)
          </PrimaryButton>
        </div>
      </BottomAction>
    </PageTransition>
  )
}
