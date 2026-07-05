import React from 'react'

export default function BottomAction({ children }) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white pt-3 pb-6 px-5 border-t border-tc-border">
      {children}
    </div>
  )
}
