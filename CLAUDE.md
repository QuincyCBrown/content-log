# Content Log

## What this is
A React app for tracking content ideas across platforms (Instagram, YouTube,
TikTok, etc.) through their lifecycle: idea -> drafting -> posted.

## Who's building this
Quincy — self-taught, learning to code hands-on through real projects.
Explain concepts in plain language, alongside the code, not just syntax.
Speed up explanations when I speed up; slow down and explain the "why"
when I ask.

## Tech stack
- React (functional components + hooks, no extra state library)
- Vite as the dev server / build tool
- localStorage for persistence (no backend/database — data lives in the
  browser). This mirrors the same pattern used in the Workout Tracker
  project at quincycbrown.github.io/WorkoutTracker/.
- Plain CSS (App.css) — no Tailwind or component libraries.

## Brand / style
Dark cinematic theme shared across Quincy's other projects:
- Background: #120E14
- Surface: #1C1620
- Silver text: #E8E6EA
- Purple-to-blue gradient accent: #7E35BF -> #4367E6

## Core concepts in play (for teaching, not just reference)
- useState: holds the entries list and form inputs in memory
- useEffect (empty deps): loads saved entries once when the app opens
- useEffect (deps: [entries]): saves entries to localStorage whenever they change
- .map(): used to update one entry in the list (cycling its status)
- .filter(): used to remove an entry from the list (delete)

## Current status: v1 complete
CRUD is fully working:
- Create: form at the top adds a new entry
- Read: entries load from localStorage on open
- Update: tapping the status pill cycles idea -> drafting -> posted
- Delete: the x button removes an entry

## Next up (v2)
- Notes field per entry
- Link field per entry (e.g. link to a draft or the live post)
- Filter/sort by platform or status

## How to run it
npm install
npm run dev
