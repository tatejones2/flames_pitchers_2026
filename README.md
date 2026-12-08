# Offseason 26–27 · Pitching Plan

A daily-use web app for the Liberty Baseball offseason throwing program. Open it and it shows **what you're throwing today**, plus that day's **arm care, drill set and med ball** work, all driven by the date. The rest of the Individual Pitcher Report (stats, arsenal, mound force, goals) is one tap away.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/ (works from any subpath; uses HashRouter)
npm run preview   # serve the built site
```

## Routes

| Route | Page |
|---|---|
| `#/` | Redirects to the last-viewed player's Today page |
| `#/:playerId/today?date=YYYY-MM-DD` | Today (← / → change day, `T` jumps to today, swipe on phones) |
| `#/:playerId/calendar` | 8-week calendar with filters |
| `#/:playerId/arm-care` · `drills` · `med-ball` · `bullpens` | Routine library, with computed calendar dates |
| `#/:playerId/report` · `goals` | Fall report and goals/progress dashboard |

## Where the data lives

- `src/data/players/<player>.ts`: profile, 56-day `schedule`, `bullpens`, optional `report`
- `src/data/shared/`: the staff's program library (arm care, drills + tool guide, med ball, team goals). Player schedules reference routines by id.
- Components never hard-code player data.

## Adding a new player

1. Copy `src/data/players/tate-jones.ts` to `src/data/players/<first-last>.ts`.
2. Edit the profile, `schedule`, `bullpens` and (optionally) `report`. Any report section you leave out is hidden.
3. Register it in `src/data/players/index.ts` (add it to the `PLAYERS` array).
4. Done. The player selector, routes and pages pick it up automatically.

**Custom routines:** to give one player a different routine, add `overrides: { armCare: { 'p1-d1': {...} } }` (or `drills` / `medBall`) to their file. It is merged over the shared library.

**Schedule validator:** in dev (`npm run dev`) the console reports, for each player, any missing or duplicate dates in the program window, wrong week numbers, unknown arm care, drill or med ball ids, and bullpen ids with no plan. Tate's schedule reports zero warnings.

## Notes

- Dates are handled as local `YYYY-MM-DD` strings and never parsed as UTC (`src/lib/dates.ts`).
- "Mark done" checkmarks are stored per browser in `localStorage` (`done:{playerId}:{date}:{block}`).
- Animations respect `prefers-reduced-motion`.

## Hosting on GitHub Pages

`.github/workflows/deploy.yml` builds the site and deploys it on every push to `main`. It can also be run by hand from the Actions tab.

One-time setup: in the repo on GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The site will then be live at `https://<user>.github.io/<repo>/`. Because the app uses `base: './'` and hash routing, it works from that subpath with no extra config.
