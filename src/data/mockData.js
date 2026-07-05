export const userProfile = {
  phoneNumber: '+91 98765 43210',
  displayNumber: '+91 98765 43210',
  verification: 'Unverified',
  lastUpdated: '2 hours ago'
}

// status: trusted | under_review | high_spam
export const reputationStatus = {
  status: 'under_review',
  headline: 'Under Review',
  subtext:
    'Your number is being reviewed based on recent reports from other users.',
  appealStatus: 'not_started',
  lastUpdated: 'Today, 11:42 AM'
}

/* -----------------------------
   NEW Reputation Dashboard Data
------------------------------*/

export const reputationSummary = {
  trustScore: 58,
  trustLevel: 'Under Review',
  trend: 'Stable',

  metrics: {
    spamReports: 18,
    blockedCalls: 47,
    outgoingActivity: 'High',
    verification: false,
    appealHistory: 0
  }
}

export const reputationSignals = [
  {
    id: 1,
    title: 'Community Reports',
    description:
      'Several users recently marked calls from your number as unwanted.',
    impact: '-20',
    type: 'negative'
  },
  {
    id: 2,
    title: 'Outgoing Call Activity',
    description:
      'Higher than normal outgoing call volume was detected.',
    impact: '-15',
    type: 'negative'
  },
  {
    id: 3,
    title: 'Verified Identity',
    description:
      'Complete verification to improve trust.',
    impact: '+0',
    type: 'neutral'
  },
  {
    id: 4,
    title: 'No Fraud Complaints',
    description:
      'No confirmed fraud reports were found.',
    impact: '+10',
    type: 'positive'
  }
]

export const flagReasons = [
  {
    id: 'reports',
    title: 'Received repeated spam reports',
    description:
      'Your number has received repeated spam reports from multiple users, which significantly impacted your caller reputation.',
    icon: 'Users'
  },
  {
    id: 'activity',
    title: 'Higher-than-normal calling activity',
    description:
      'Our systems detected unusually frequent outgoing calls compared with typical personal usage patterns.',
    icon: 'PhoneOutgoing'
  },
  {
    id: 'verification',
    title: 'Trust signals require verification',
    description:
      'Some activity associated with this number requires additional verification before its reputation can be updated.',
    icon: 'ShieldCheck'
  }
]

export const appealReasons = [
  {
    id: 'personal',
    title: 'Personal Number',
    description:
      'This is my personal number, used for regular calls.',
    icon: 'User'
  },
  {
    id: 'business',
    title: 'Business Number',
    description:
      'This number is used for a registered business.',
    icon: 'Briefcase'
  },
  {
    id: 'incorrect',
    title: 'Incorrect Classification',
    description:
      'I believe this label was applied by mistake.',
    icon: 'ShieldAlert'
  },
  {
    id: 'compromised',
    title: 'Number Compromised',
    description:
      'This number may have been used without my knowledge.',
    icon: 'ShieldOff'
  },
  {
    id: 'other',
    title: 'Other',
    description:
      'None of the above describe my situation.',
    icon: 'MoreHorizontal'
  }
]

export const evidenceOptions = [
  {
    id: 'gov_id',
    title: 'Government ID',
    description: 'A valid photo ID issued by the government',
    icon: 'BadgeCheck'
  },
  {
    id: 'business_reg',
    title: 'Business Registration',
    description: 'Certificate of incorporation or registration',
    icon: 'FileText'
  },
  {
    id: 'gst',
    title: 'GST Certificate',
    description: 'GST registration document',
    icon: 'Receipt'
  },
  {
    id: 'website',
    title: 'Business Website',
    description: 'A link to your active business website',
    icon: 'Globe'
  },
  {
    id: 'business_card',
    title: 'Business Card',
    description: 'A photo of your business card',
    icon: 'IdCard'
  }
]

export const trackerStages = [
  {
    id: 'submitted',
    title: 'Submitted',
    description: 'Your appeal has been received.'
  },
  {
    id: 'documents',
    title: 'Documents Verified',
    description:
      'Your evidence is being checked for completeness.'
  },
  {
    id: 'review',
    title: 'Human Review',
    description:
      'A member of our trust team is reviewing your case.'
  },
  {
    id: 'decision',
    title: 'Decision',
    description:
      'You will be notified of the outcome.'
  }
]