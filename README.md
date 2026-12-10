<<<<<<< HEAD
# Chinta Sri Durga Rohit — AI & ML Systems Engineer Portfolio

Neo-Brutalist engineering portfolio built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, **React Three Fiber**, and a zero-API-key **BM25 Grounded Local RAG Engine**.

## Features

- **Neo-Brutalist Visual System:** Soft Mint (`#EBF3EB`), Crisp Off-White (`#FAFAF7`), Pitch Black (`#0A0A0A`), Safety Orange (`#FF5C00`), Acid Lime (`#B8FF00`), and Forest Green (`#14532D`) with `3px` borders, hard offset shadows, and tactile press states.
- **Typography:** `Space Grotesk` (headings), `Inter` (body), and `Inconsolata` (telemetry and stack tags).
- **Interactive Hero 3D System Topology (`SYSTEM // TOPOLOGY`):** Lazy-loaded React Three Fiber graph (`ssr: false`) with 3D-to-2D projected DOM labels connecting `ROHIT // CORE` to all 4 Flagship Systems and `AInsights R&D`, plus an interactive 2D SVG fallback for mobile and `prefers-reduced-motion`.
- **Neo-Brutalist Vector Pointer Cursor:** Sharp Safety Orange vector pointer arrow that morphs into `INSPECT →`, `CHAT`, and `EXPLORE` pills on interactive targets (disabled on touch devices and text inputs).
- **Featured Systems Spotlight & Engineering Lab:** Full-width spotlight card with a Neo-Brutalist dropdown selector (`SYS // 01` – `SYS // 04`) and `PREV`/`NEXT` controls, expandable Case Study modals, and a transparent **Engineering Lab & Learning Archive** strip (`AInsights` & `CIFAKE Detector`).
- **Mini Rohit (`/api/chat`):** 100% pure TypeScript BM25 + Synonym Expansion grounded retriever with `<5ms` deterministic responses, zero external API keys, input-length validation (`400` chars), per-IP rate limiting (`15 req/min`), and strict guardrails against off-topic prompts and unverified metrics.

## Local Setup

No environment variables or API keys are required.

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your resume PDF (optional — buttons degrade gracefully to an email request popover if absent):
   - Place your latest resume at `public/resume.pdf`.

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js preset (**do not** enable static export, as `/api/chat` uses the Node.js serverless runtime).
4. Click **Deploy** — zero environment variables required.
=======
# portfolio
Personal portfolio
>>>>>>> 963f882f4562d1622ca130c6ce742e8340bfaf0b
