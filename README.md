# LearnAble

**Empowering Every Child to Learn Their Way.**

LearnAble is an inclusive, AI-powered homeschooling platform designed for children of all abilities, including those with visual, hearing, cognitive, developmental, and physical disabilities. This repository contains the initial production-ready project foundation and accessible marketing homepage.

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Getting started

Install Node.js 20.9 or newer, clone the repository, and install dependencies:

```bash
git clone https://github.com/vinodkumar1947/learnable.git
cd learnable
npm install
```

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Commands

```bash
npm run dev     # Start the development server
npm run lint    # Run ESLint
npm run build   # Create an optimized production build
npm run start   # Serve the production build
```

## Deployment

### Vercel dashboard

1. Sign in to [Vercel](https://vercel.com) and select **Add New → Project**.
2. Import the `vinodkumar1947/learnable` GitHub repository.
3. Keep the detected **Next.js** framework preset and default build settings.
4. Select **Deploy**. No environment variables are required for this foundation.
5. In **Project Settings → Git**, confirm the production branch is `main`. Future pushes to `main` will deploy automatically.

### Vercel CLI

```bash
npx vercel
npx vercel --prod
```

Follow the prompts to link or create the Vercel project. Vercel will detect the Next.js configuration automatically.

## Accessibility foundation

The landing page uses semantic landmarks, keyboard-visible focus styles, a skip link, readable contrast, responsive layouts, touch-friendly controls, and reduced-motion support. Accessibility should continue to be tested as product functionality is added.
