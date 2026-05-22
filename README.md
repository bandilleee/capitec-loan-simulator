# Qualify — Loan Eligibility Simulator

## Overview
Qualify is a production-grade frontend web application
that allows users to check whether they qualify for a
personal loan. Users input their personal, financial,
and loan details across a guided three-step form and
receive a rich, data-driven eligibility result —
all powered by mocked data on the frontend.

Built for the Capitec Bank Frontend Engineering
take-home assessment.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | File-based routing, SSR, easy to Dockerise |
| JavaScript (ES6+) | As specified — no TypeScript |
| Tailwind CSS | Utility-first styling, responsive layouts |
| Framer Motion | Page transitions, step animations, slider physics |
| Recharts | Income vs expenses vs repayment bar chart |
| Jest | Unit tests for the loan calculator logic |
| Docker | Multi-stage production Dockerfile |

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher

### Run locally
```bash
git clone https://github.com/bandilleee/capitec-loan-simulator.git
cd capitec-loan-simulator
npm install
npm run dev
```

Open http://localhost:3000

### Run tests
```bash
npm test
```

### Build for production
```bash
npm run build
npm start
```

## Running with Docker

### Build the image
```bash
docker build -t qualify .
```

### Run the container
```bash
docker run -p 3000:3000 qualify
```

Open http://localhost:3000

The multi-stage Dockerfile keeps the production
image lean — source code and dev dependencies
are excluded from the final image.

## Project Structure

```
capitec-loan-simulator/
├── app/
│   ├── layout.js          # Root layout, fonts, metadata, providers
│   ├── page.js            # Landing page /
│   ├── simulator/
│   │   └── page.js        # Multi-step simulator /simulator
│   └── results/
│       └── page.js        # Results page /results
├── components/
│   ├── ui/                # Reusable dumb UI components
│   │   ├── Button.jsx
│   │   ├── InputField.jsx
│   │   ├── SelectField.jsx
│   │   ├── RangeSlider.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Loader.jsx
│   │   ├── Badge.jsx
│   │   └── CountUp.jsx
│   ├── simulator/         # Smart form step components
│   │   ├── StepOne.jsx
│   │   ├── StepTwo.jsx
│   │   ├── StepThree.jsx
│   │   ├── LiveRepaymentPreview.jsx
│   │   └── StepNavigation.jsx
│   ├── results/           # Results page components
│   │   ├── EligibilityBadge.jsx
│   │   ├── ApprovalGauge.jsx
│   │   ├── RiskBadge.jsx
│   │   ├── RepaymentChart.jsx
│   │   ├── BreakdownCard.jsx
│   │   ├── PaymentScheduleTable.jsx
│   │   ├── SuggestionCard.jsx
│   │   └── ActionButtons.jsx
│   └── layout/
│       ├── Navbar.jsx
│       ├── Footer.jsx
│       ├── PageTransition.jsx
│       └── RulesLoader.jsx
├── context/
│   └── SimulatorContext.jsx  # Global state — form data, result, phase
├── hooks/
│   └── useSimulator.js       # Custom hook for context access
├── lib/
│   ├── loanCalculator.js     # Core eligibility and repayment logic
│   ├── mockApi.js            # Mock layer mirroring 4 API endpoints
│   └── formatters.js         # Currency and percentage formatters
├── data/
│   └── mockProfiles.js       # Five pre-filled example profiles
├── constants/
│   └── loanConstants.js      # NCA-aligned validation rules and limits
├── __tests__/
│   └── loanCalculator.test.js # 14 Jest unit tests
├── Dockerfile
├── .dockerignore
└── README.md
```

## Eligibility Logic

The eligibility engine lives in `lib/loanCalculator.js`
as a pure JavaScript function with no React dependencies.

### Six eligibility gates — checked in order:

| Gate | Rule |
|---|---|
| Age | Must be between 18 and 65 |
| Employment | Must not be unemployed |
| Employment duration | Minimum 3 months |
| Minimum income | Gross monthly income at least R 5,000 |
| Expense check | Monthly expenses must not exceed income |
| Affordability | Monthly repayment must not exceed 30% of gross income |

The 30% affordability threshold is aligned with the
National Credit Act (NCA) which governs responsible
lending in South Africa.

### Monthly repayment formula

Standard reducing balance amortisation:

```
M = P × r × (1+r)^n / ((1+r)^n - 1)

M = monthly repayment
P = principal (loan amount)
r = monthly interest rate (annual rate ÷ 12)
n = term in months
```

### Interest rate bands

| Credit Score | Band | Rate |
|---|---|---|
| 750 – 850 | Excellent | 10.5% p.a. |
| 650 – 749 | Good | 12.5% p.a. |
| 550 – 649 | Fair | 15.0% p.a. |
| 300 – 549 | Poor | 18.5% p.a. |
| Not provided | Default | 15.0% p.a. |

## Mock API Layer

`lib/mockApi.js` mirrors the four endpoints from
the Capitec API specification:

| Function | Mirrors |
|---|---|
| checkEligibility(formData) | POST /api/loans/eligibility |
| getLoanProducts() | GET /api/loans/products |
| calculateRate(...) | POST /api/loans/calculate-rate |
| getValidationRules() | GET /api/loans/validation-rules |

`checkEligibility` and `getLoanProducts` are fully
wired to the UI. `getValidationRules` is fetched on
app load and stored in context to drive form validation
dynamically. `calculateRate` is implemented and ready
to wire to a standalone rate calculator in a future sprint.

To connect to a real backend — replace the body of
each function with a fetch() call to the real endpoint.
No component changes are required.

## Security

Security headers are applied to all routes via
next.config.mjs:

- X-Frame-Options: DENY — prevents clickjacking
- X-Content-Type-Options: nosniff — prevents MIME sniffing
- X-XSS-Protection: 1; mode=block — blocks XSS in older browsers
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: restricts camera, microphone, geolocation
- Strict-Transport-Security: enforces HTTPS

Input fields have maxLength constraints at the browser
level backed by server-side length validation in
validateStep.

## Key Decisions

### Why React Context and not Redux or Zustand?
The shared state is simple — form data, current step,
phase, result, and validation rules. Five pieces.
Context is built into React, requires no extra library,
and is the correct tool at this scale. Redux and Zustand
are appropriate for large applications with complex state
requirements. Using them here would be over-engineering.

### Why is the calculator on the frontend?
In production the eligibility logic would live on a
backend server connected to credit bureau APIs and
logged for NCA compliance. For this assessment it lives
in an isolated lib/ module as a pure JavaScript function.
Connecting to a real backend requires changing only the
mockApi.js functions — no component changes needed.

### Why 15% as the default interest rate?
15% is the fair band rate and the appropriate neutral
rate when the applicant's credit score is unknown.
It neither punishes the applicant with the maximum
rate nor exposes the lender to unnecessary risk
with the minimum rate.

### Why Next.js for a frontend-only project?
File-based routing makes the three-page flow clean
and explicit. App Router aligns with modern React
patterns. It is industry standard and trivial to
Dockerise — as demonstrated by the included Dockerfile.

## What I Would Add With More Time

- Full accessibility audit — ARIA labels, keyboard
  navigation, WCAG AA colour contrast verification
- Integration tests with React Testing Library —
  testing the complete form submission flow
- Wire calculateRate to a standalone rate calculator
  on the landing page
- Loan comparison — show multiple term options
  side by side on the results page
- i18n — Afrikaans language support alongside English
- Server-side validation and a real backend connection

## Running Tests

```bash
npm test
```

14 unit tests covering:
- Happy path — valid applicant approved
- All six eligibility gate failures
- Boundary conditions — minimum and maximum age
- Formula accuracy — monthly payment calculation
- Credit score to interest rate mapping
- Payment schedule length matching loan term

---

Built by Bandile — May 2026
Capitec Bank Frontend Engineering Assessment
