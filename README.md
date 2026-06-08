# SafeCircle

A real women & personal safety app built for India. Unlike demo apps, this has a working backend, real SMS alerts, and Hindi/English support.

## What's Different From Safe Circle (Bolt)
| Feature | Safe Circle (Bolt) | This App |
|---------|-------------------|----------|
| SOS Button | Fake UI only | Real SMS via Twilio |
| Location Sharing | Offline placeholder | Real GPS watchPosition |
| Backend | None | Supabase (Postgres + RLS) |
| Hindi Support | None | Full Hindi/English toggle |
| India Helplines | Generic | 112, 1098, 181, 100, 1091, 102 |
| Check-in Timer | None | Built in with auto-alert |
| Legal Info | None | Links to Know Your Rights app |

## Setup

### 1. Install
```bash
npm install
cp .env.example .env.local
```

### 2. Supabase
1. Go to supabase.com → New project
2. SQL Editor → run `supabase/migrations/001_initial_schema.sql`
3. Settings → API → copy URL and anon key → paste in `.env.local`

### 3. Twilio (for real SMS)
1. Sign up at twilio.com (free trial)
2. Get Account SID, Auth Token, and a phone number
3. Add to `.env.local`

Without Twilio, SOS is logged to database but SMS won't send. A console note will appear.

### 4. Run
```bash
npm run dev
# → http://localhost:3000
```

### 5. Deploy
```bash
git init && git add . && git commit -m "SafeCircle MVP"
# Push to GitHub, then import to Vercel
# Add env vars in Vercel dashboard before deploying
```

## Pages
- `/` — Landing page with hero, features, helplines
- `/dashboard` — Main safety hub
- `/emergency` — SOS hold button (real GPS + Twilio SMS)
- `/contacts` — Add/manage trusted contacts
- `/location` — Live location sharing
- `/checkin` — Timer with auto-alert if missed
- `/safety-tips` — Hindi + English safety guides

## Tech Stack
- Next.js 15 + TypeScript
- Supabase (Postgres + Auth + Realtime)
- Twilio (SMS alerts)
- Tailwind CSS
- Deployed on Vercel (free)
