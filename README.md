# QGin Frontend (Next.js + React)

The QGin pages render from React element trees in the Next.js App Router. The landing page renders at `/`; application pages use routes such as `/login`, `/pricing`, and `/dashboard`. The project contains no static HTML page files.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Page markup lives in `app/converted/pages.tsx`; page styles and browser scripts are stored under `public/page-styles` and `public/page-scripts`.

## Build and run

```bash
npm run build
npm start
```