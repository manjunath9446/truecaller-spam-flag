import React from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home.jsx'
import CallerReputation from './pages/CallerReputation.jsx'
import WhyFlagged from './pages/WhyFlagged.jsx'
import Appeal from './pages/Appeal.jsx'
import UploadEvidence from './pages/UploadEvidence.jsx'
import AppealSubmitted from './pages/AppealSubmitted.jsx'
import AppealTracker from './pages/AppealTracker.jsx'
import Decision from './pages/Decision.jsx'
import { AppealProvider } from './hooks/useAppealState.jsx'

function AnimatedRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reputation" element={<CallerReputation />} />
        <Route path="/reputation/why-flagged" element={<WhyFlagged />} />
        <Route path="/reputation/appeal" element={<Appeal />} />
        <Route path="/reputation/appeal/evidence" element={<UploadEvidence />} />
        <Route path="/reputation/appeal/submitted" element={<AppealSubmitted />} />
        <Route path="/reputation/appeal/tracker" element={<AppealTracker />} />
        <Route path="/reputation/appeal/decision" element={<Decision />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AppealProvider>
      <HashRouter>
        <div className="app-shell">
          <AnimatedRoutes />
        </div>
      </HashRouter>
    </AppealProvider>
  )
}
