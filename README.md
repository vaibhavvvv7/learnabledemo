# LearnAble

**Empowering Every Child to Learn Their Way.**

LearnAble is an inclusive, AI-powered homeschooling platform designed for children of all abilities, including those with visual, hearing, cognitive, developmental, and physical disabilities. This repository contains the production-ready project foundation and accessible marketing homepage.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Linter:** ESLint

---

## Project Structure

```
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css         # Design tokens & responsive styles
│   ├── layout.tsx          # Root layout with accessibility metadata
│   └── page.tsx            # Main landing page entry point
└── components/
    ├── Logo.tsx            # Accessible brand logo mark
    ├── Navigation.tsx      # Main site navigation bar
    ├── Hero.tsx            # Hero section with CTA & trust badges
    ├── LearningCard.tsx    # Interactive lesson preview visual card
    ├── Features.tsx        # Modular feature cards
    ├── About.tsx           # Approach & mission section
    └── Footer.tsx          # Site footer
```

---

## Getting Started

### Prerequisites

- Node.js 20.9 or newer

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/vaibhavvvv7/learnabledemo.git
cd learnabledemo
npm install
```

---

## Development & Build Commands

```bash
npm run dev     # Start local development server (http://localhost:3000)
npm run lint    # Run ESLint validation
npm run build   # Create optimized production build
npm run start   # Serve production build locally
```

---

## Branch & Pull Request Workflow

To contribute or work on feature tickets:

1. Create a feature or chore branch from `main`:
   ```bash
   git checkout -b feature/LA-XXX-description
   # or for maintenance/review tasks:
   git checkout -b chore/LA-001-project-review
   ```
2. Implement and test your changes locally.
3. Validate code quality before pushing:
   ```bash
   npm run lint
   npm run build
   ```
4. Commit and push your branch:
   ```bash
   git push -u origin feature/LA-XXX-description
   ```
5. Open a Pull Request (PR) targeting the `main` branch. **Never push directly to `main`.**

---

## Vercel Deployment

This project is configured for automated deployments on [Vercel](https://vercel.com).

### Automatic Deployments
- Pushes to the `main` branch automatically deploy to production.
- Pull Requests generate isolated Vercel Preview Deployments for code review.

### Vercel Dashboard Setup
1. Import the `vaibhavvvv7/learnabledemo` GitHub repository in Vercel.
2. Select **Next.js** framework preset.
3. Deploy with default build settings (`npm run build`).

---

## Accessibility Foundation

The application incorporates key accessibility features out of the box:
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`, `article`, `section`)
- Skip-to-content keyboard link (`.skip-link`)
- Visible keyboard focus indicators (`:focus-visible`)
- Reduced-motion support (`prefers-reduced-motion`)
- WCAG-compliant color contrast ratios
