# ClipMind AI — official website and download center (Next.js 14, TypeScript, Tailwind)

## Run
    npm install
    cp .env.example .env.local
    npm run dev       # http://localhost:3000
    npm run build     # verify before deploying

## Deploy on Vercel
Push to GitHub → import the repo in Vercel → add the variables from `.env.example` → Deploy. Every push redeploys.

## Release a new version (edit `lib/downloads.ts` only)
1. Upload the new file (e.g. to MediaFire) and copy its link.
2. In `lib/downloads.ts` update `url`, `fileName`, and optionally `version` and `size` (shown on the card only when set).
3. Commit and push; Vercel redeploys.

## Enable Android
In `lib/downloads.ts` set `ANDROID.url` to the real APK link, fill `fileName`, and set `available: true`. The button stays disabled and shows "Coming Soon" until both `available` and `url` are set.

## Notes
- The Windows button opens the official MediaFire page in a new tab; the package is a ZIP, not an EXE installer.
- No payments, subscriptions, download counters or statistics exist on this site.
- Contact form delivery needs `CONTACT_WEBHOOK_URL`; otherwise it reports that delivery is not configured.
- The hero preview and the "See the workflow" demo are illustrations; the demo only simulates progress.
- Replace the placeholder text on `/privacy` and `/terms` (`app/[legal]/page.tsx`) before launch.
