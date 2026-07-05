# Truecaller — Caller Reputation & Appeal

A high-fidelity, production-quality prototype of a new consumer feature for
Truecaller: **Caller Reputation & Appeal**. It lets a user understand their
caller reputation, see the general reasons behind a status, appeal an
incorrect spam label, upload supporting evidence, and track their appeal
through to a decision — all without ever exposing the underlying spam
detection model.

This is a front-end only prototype. There is no backend, no authentication,
and no real data. All state is mocked and lives in memory for the duration
of the session.

---

## Why this feature exists

Truecaller labels numbers as spam based on signals from its user community.
Today, a flagged user has no visibility into *why* they were flagged and no
structured way to contest it. This prototype closes that loop with three
principles:

1. **Transparency without exposing the algorithm.** Users see meaningful,
   plain-language reason categories — never a raw score or model internals.
2. **One clear action per screen.** Every screen has a single primary next
   step, reducing cognitive load during what is often a stressful moment
   for the user.
3. **Progressive disclosure.** Status → Reasons → Appeal → Evidence →
   Tracking → Decision. Each step reveals only what's relevant at that
   point in the journey.

---

## Screens

| # | Screen | Route |
|---|--------|-------|
| 1 | Home (with new Caller Reputation card) | `/` |
| 2 | Caller Reputation | `/reputation` |
| 3 | Why was I flagged | `/reputation/why-flagged` |
| 4 | Appeal — reason selection | `/reputation/appeal` |
| 5 | Upload Evidence | `/reputation/appeal/evidence` |
| 6 | Appeal Submitted | `/reputation/appeal/submitted` |
| 7 | Appeal Tracker | `/reputation/appeal/tracker` |
| 8 | Decision (Approved / Rejected preview toggle) | `/reputation/appeal/decision` |

The app uses `HashRouter` so it can be opened directly as a static build
with no server-side routing configuration required.

---

## Design system

- **Color:** Truecaller Blue (`#0A5FEF`) as the single primary color, white
  background, light gray cards (`#F7F8FA`), soft dividers, and accent
  colors (green / amber / red) used only to communicate status — never
  decoratively.
- **Typography:** Inter, with a clear size and weight hierarchy. Large page
  titles, short supporting copy, no dense paragraphs, no legal language.
- **Shape:** 20px rounded cards, large touch targets, generous whitespace.
- **Motion:** Subtle only — page slide transitions, button press feedback,
  progress bar and timeline reveal animations, shimmer-ready loading
  states. Respects `prefers-reduced-motion`.
- **Icons:** Lucide React throughout, used to support meaning (never purely
  decorative).

## Reusable components

All in `src/components/`:

- `StatusCard` — large reputation status card (Trusted / Under Review / High Spam Reports)
- `PrimaryButton` / `SecondaryButton` — consistent CTA system, one primary action per screen
- `Timeline` — vertical appeal progress timeline with active/complete states
- `ProgressStepper` — horizontal 3-step progress indicator for the appeal flow
- `InformationCard` / `InformationRow` — structured detail rows (phone number, verification, etc.)
- `ReasonChip` — selectable card used in flag reasons and appeal reason selection
- `UploadCard` — file upload row with uploaded/empty states
- `SuccessBanner` — animated success state used on submission
- `TopBar` — back navigation + page title
- `BottomAction` — sticky bottom CTA container
- `PageTransition` — shared page enter/exit animation wrapper

## State management

`src/hooks/useAppealState.jsx` provides a lightweight React Context that
carries the user's appeal reason, uploaded evidence, and generated
reference ID across the multi-step appeal flow, without any backend.

## Mock data

All content lives in `src/data/mockData.js` — user profile, reputation
status, flag reasons, appeal reasons, evidence options, and tracker
stages. Swap this file for real API responses to wire up the real
product.

---

## Tech stack

- React 18
- Vite 5
- React Router 6 (`HashRouter`)
- Tailwind CSS 3
- Framer Motion
- Lucide React icons

No backend, no authentication, no external services.

---

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

The app is mobile-first and best viewed at a narrow viewport (375–430px).
Use your browser's device toolbar to simulate a phone, or resize the
window — the layout is centered and capped at 480px on larger screens.

---

## Project structure

```
truecaller-caller-reputation/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── BottomAction.jsx
    │   ├── InformationCard.jsx
    │   ├── PageTransition.jsx
    │   ├── PrimaryButton.jsx
    │   ├── ProgressStepper.jsx
    │   ├── ReasonChip.jsx
    │   ├── SecondaryButton.jsx
    │   ├── StatusCard.jsx
    │   ├── SuccessBanner.jsx
    │   ├── Timeline.jsx
    │   ├── TopBar.jsx
    │   └── UploadCard.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── CallerReputation.jsx
    │   ├── WhyFlagged.jsx
    │   ├── Appeal.jsx
    │   ├── UploadEvidence.jsx
    │   ├── AppealSubmitted.jsx
    │   ├── AppealTracker.jsx
    │   └── Decision.jsx
    ├── data/
    │   └── mockData.js
    ├── hooks/
    │   └── useAppealState.jsx
    └── utils/
        └── cn.js
```
