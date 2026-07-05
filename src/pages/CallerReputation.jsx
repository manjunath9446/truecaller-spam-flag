import React from 'react'
import { useNavigate } from 'react-router-dom'
import { HelpCircle, FileEdit } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import StatusCard from '../components/StatusCard.jsx'
import InformationCard, { InformationRow } from '../components/InformationCard.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import SecondaryButton from '../components/SecondaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { userProfile, reputationStatus } from '../data/mockData.js'

const APPEAL_STATUS_LABEL = {
  not_started: 'No active appeal',
  in_progress: 'Appeal in progress',
  resolved: 'Resolved'
}

export default function CallerReputation() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <TopBar title="Caller Reputation" />

      <div className="flex-1 px-5 pt-2 pb-4">
        <StatusCard status={reputationStatus.status} />

        <div className="mt-6">
          <p className="text-[12.5px] font-semibold text-tc-muted uppercase tracking-wide mb-2 px-1">Details</p>
          <InformationCard>
            <InformationRow label="Phone number" value={userProfile.displayNumber} />
            <InformationRow
              label="Verification"
              value={userProfile.verification}
              valueClassName={userProfile.verification === 'Verified' ? 'text-tc-green' : 'text-tc-muted'}
            />
            <InformationRow
              label="Appeal status"
              value={APPEAL_STATUS_LABEL[reputationStatus.appealStatus]}
            />
            <InformationRow label="Last updated" value={reputationStatus.lastUpdated} />
          </InformationCard>
        </div>

        <div className="mt-6">
          <p className="text-[13px] text-tc-ink-soft leading-relaxed px-1">
            If you think this status doesn't reflect how you use this number, you can see the reasons behind it and start an appeal.
          </p>
        </div>
      </div>

      <BottomAction>
        <div className="flex flex-col gap-3">
          <SecondaryButton icon={HelpCircle} onClick={() => navigate('/reputation/why-flagged')}>
            Why was I flagged
          </SecondaryButton>
          <PrimaryButton icon={FileEdit} onClick={() => navigate('/reputation/appeal')}>
            Appeal
          </PrimaryButton>
        </div>
      </BottomAction>
    </PageTransition>
  )
}
