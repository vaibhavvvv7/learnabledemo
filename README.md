# LearnAble

**Empowering Every Child to Learn Their Way.**

LearnAble is an inclusive, AI-powered homeschooling platform designed for children of all abilities, including those with visual, hearing, cognitive, developmental, and physical disabilities. This repository contains the project foundation, accessible marketing homepage, parent registration/login, and protected parent dashboard.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Linter:** ESLint
- **Authentication:** Supabase Auth (with local fallback provider)

---

## Environment Variables Configuration

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

### Environment Variable Names:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
```

### Vercel Deployment Setup:
1. In your Vercel Project Dashboard, navigate to **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Re-deploy the application.

*Note: If environment variables are omitted during local review, the application seamlessly utilizes an in-memory & local-storage session provider for offline testing.*

---

## Getting Started

### Installation

Install Node.js 20.9 or newer, clone the repository, and install dependencies:

```bash
git clone https://github.com/vaibhavvvv7/learnabledemo.git
cd learnabledemo
npm install
```

### Local Development

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Commands

```bash
npm run dev     # Start local development server (http://localhost:3000)
npm run lint    # Run ESLint validation
npm run build   # Create optimized production build
npm run start   # Serve production build locally
```

---

## Protected Routes & Testing Instructions

- **Public Routes:** `/` (Landing Page), `/login`, `/register`
- **Protected Route:** `/dashboard`

### Testing Authentication & Protection:
1. **Registration:** Visit `/register`, fill out First Name, Last Name, Email, and Password (8+ characters). Click **Create Account** to register and automatically enter the protected `/dashboard`.
2. **Session Persistence:** Refresh the page on `/dashboard`. The session will remain active.
3. **Logout:** Click **Log out** in the header. The session will terminate and redirect to the homepage (`/`).
4. **Protected Redirect:** Attempt visiting `/dashboard` directly while logged out. You will be automatically redirected to `/login`.
5. **Login:** Visit `/login` and sign in using your registered credentials (e.g. `parent@example.com` / `password123`).

---

## Branch & Pull Request Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/LA-004-parent-authentication
   ```
2. Run validation commands before pushing:
   ```bash
   npm run lint
   npm run build
   ```
3. Commit and push to GitHub, then open a Pull Request.

---

## Accessibility Foundation

The application incorporates key accessibility features:
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`, `section`, `aside`)
- Skip-to-content keyboard link (`.skip-link`)
- Visible keyboard focus indicators (`:focus-visible`)
- Reduced-motion support (`prefers-reduced-motion`)
- WCAG-compliant color contrast ratios
