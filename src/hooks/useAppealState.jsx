import React, { createContext, useContext, useMemo, useState } from 'react'

const AppealContext = createContext(null)

function generateReferenceId() {
  const part = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `TC-AP-${part}`
}

export function AppealProvider({ children }) {
  const [reasonId, setReasonId] = useState(null)
  const [evidenceFiles, setEvidenceFiles] = useState([])
  const [referenceId, setReferenceId] = useState(null)
  const [submittedAt, setSubmittedAt] = useState(null)
  const [decisionStatus, setDecisionStatus] = useState(null)

  const submitAppeal = () => {
    const id = generateReferenceId()
    setReferenceId(id)
    setSubmittedAt(new Date())
    return id
  }

  const resetAppeal = () => {
    setReasonId(null)
    setEvidenceFiles([])
    setReferenceId(null)
    setSubmittedAt(null)
    setDecisionStatus(null)
  }

  const value = useMemo(() => ({
    reasonId, setReasonId,
    evidenceFiles, setEvidenceFiles,
    referenceId, setReferenceId,
    submittedAt, setSubmittedAt,
    decisionStatus, setDecisionStatus,
    submitAppeal, resetAppeal
  }), [reasonId, evidenceFiles, referenceId, submittedAt, decisionStatus])

  return (
    <AppealContext.Provider value={value}>
      {children}
    </AppealContext.Provider>
  )
}

export function useAppealState() {
  const ctx = useContext(AppealContext)
  if (!ctx) throw new Error('useAppealState must be used within AppealProvider')
  return ctx
}
