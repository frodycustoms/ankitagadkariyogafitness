# Ankita Yoga — Vercel website

A responsive Next.js yoga-teacher website with cream/earthy styling, light/dark theme, gentle CSS motion, class/pricing sections, photo gallery, YouTube embeds, Instagram Reels embeds and a simple Studio Manager.

## Run locally
1. Install Node.js 20+.
2. Extract this folder and run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project**, import the repository and deploy.
3. Framework preset: Next.js. Build command: `npm run build`.

## Add content
Open **Studio manager** in the footer. Add public image URLs (maximum five), YouTube URLs and Instagram Reel URLs. Current content is saved in that browser's localStorage, so it is not shared across devices or administrators.

## Persistent cloud storage (recommended before public launch)
This starter uses browser storage for a no-setup demo. To share edits between devices, connect Supabase:
1. Create a Supabase project.
2. Create a public Storage bucket named `ankita-media`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to Vercel Environment Variables (and `.env.local` locally).
4. For a production admin, add Supabase Auth and a database table for gallery/video/reel records, with Row Level Security. Keep the service-role key server-side only.

The included Studio Manager is intentionally a prototype and is not password protected. Do not publish it as a public content-management tool until authentication and server-side authorization are implemented. For now, only use it yourself or remove the footer link.

## Customize
- Replace the hero image and the five gallery placeholders with Ankita's own photos.
- The profile copy, schedule, fee, language and social links are in `app/page.tsx`.
- Theme, typography, spacing and responsive styling are in `app/globals.css`.
