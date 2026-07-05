import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import SuccessBanner from '../components/SuccessBanner.jsx'
import InformationCard, { InformationRow } from '../components/InformationCard.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { useAppealState } from '../hooks/useAppealState.jsx'

export default function AppealSubmitted() {
  const navigate = useNavigate()
  const { referenceId, submitAppeal } = useAppealState()

  useEffect(() => {
    if (!referenceId) {
      submitAppeal()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <PageTransition>
      <div className="flex-1 px-5 pt-14 pb-4 flex flex-col">
        <SuccessBanner
          title="Appeal submitted"
          description="We've received your appeal and supporting documents. Our team will review it shortly."
        />

        <InformationCard>
          <InformationRow
            label="Reference ID"
            value={referenceId || 'TC-AP-XXXXX'}
          />
          <InformationRow label="Estimated completion" value="3 business days" />
        </InformationCard>

        <div className="flex items-center gap-2.5 mt-5 px-1">
          <Calendar size={15} className="text-tc-muted shrink-0" strokeWidth={2} />
          <p className="text-[12px] text-tc-muted leading-relaxed">
            You'll get a notification the moment there's an update. You can also check progress anytime.
          </p>
        </div>
      </div>

      <BottomAction>
        <PrimaryButton onClick={() => navigate('/reputation/appeal/tracker')}>
          Track Appeal
        </PrimaryButton>
      </BottomAction>
    </PageTransition>
  )
}
