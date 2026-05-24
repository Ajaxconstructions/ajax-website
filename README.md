# Ajax Construction Website

Premium one-page website for Ajax Construction — Melbourne carpentry, cladding, and construction.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis (smooth scroll)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Media

All media lives in `public/media/` and is referenced as `/media/...` in code.

| Path | Usage |
|------|--------|
| `/media/hero/hero-loop.mp4` | Hero background video |
| `/media/selected-work/*.mp4` | Recent Work project videos |
| `/media/services/*` | Service card images |
| `/media/about/team.jpeg` | About section photo |
| `/media/motorsport/*.jpeg` | Motorsport partnership images |

Update content in `content/site.ts`, `content/services.ts`, and `content/selected-work.ts`.

## Build

```bash
npm run build
npm start
```
