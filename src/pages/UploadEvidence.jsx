import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock3 } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import TopBar from '../components/TopBar.jsx'
import ProgressStepper from '../components/ProgressStepper.jsx'
import UploadCard from '../components/UploadCard.jsx'
import PrimaryButton from '../components/PrimaryButton.jsx'
import BottomAction from '../components/BottomAction.jsx'
import { evidenceOptions } from '../data/mockData.js'
import { useAppealState } from '../hooks/useAppealState.jsx'

export default function UploadEvidence() {
  const navigate = useNavigate()
  const { evidenceFiles, setEvidenceFiles } = useAppealState()

  const handleUpload = (id, file) => {
    setEvidenceFiles((prev) => {
      const withoutExisting = prev.filter((item) => item.id !== id)
      return [...withoutExisting, { id, fileName: file.name }]
    })
  }

  const isUploaded = (id) => evidenceFiles.some((item) => item.id === id)
  const hasAtLeastOne = evidenceFiles.length > 0

  return (
    <PageTransition>
      <TopBar title="Upload Evidence" />

      <div className="px-5 pt-1 pb-4">
        <ProgressStepper steps={['Reason', 'Evidence', 'Review']} currentStep={1} />
      </div>

      <div className="flex-1 px-5 pb-4">
        <p className="text-[19px] font-bold text-tc-ink tracking-[-0.01em]">Add supporting documents</p>
        <p className="text-[13px] text-tc-muted mt-1.5 mb-5">
          Upload at least one document to help our team verify your appeal.
        </p>

        <div className="flex flex-col gap-3">
          {evidenceOptions.map((option) => (
            <UploadCard
              key={option.id}
              title={option.title}
              description={option.description}
              icon={option.icon}
              uploaded={isUploaded(option.id)}
              onUpload={(file) => handleUpload(option.id, file)}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5 mt-6 px-4 py-3 rounded-xl2 bg-tc-blue-tint">
          <Clock3 size={16} className="text-tc-blue shrink-0" strokeWidth={2} />
          <p className="text-[12.5px] text-tc-blue font-medium">Estimated review time: 3 business days</p>
        </div>
      </div>

      <BottomAction>
        <PrimaryButton
          disabled={!hasAtLeastOne}
          onClick={() => navigate('/reputation/appeal/submitted')}
        >
          Submit Appeal
        </PrimaryButton>
      </BottomAction>
    </PageTransition>
  )
}
