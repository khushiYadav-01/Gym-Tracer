# Gym Tracker — Handover

Everything needed to pick this project up in a fresh session. Last updated: 21 Dec 2026.

## 1. What this is

A website to log gym workouts and track progress, modelled on a paper gym card (six training days, exercises per day, weight and reps per set). The user-facing description is in [README.md](README.md).

| | |
|---|---|
| **Local folder** | `C:\Users\khush\OneDrive\Desktop\Gym_Tracker` |
| **GitHub repo** | https://github.com/khushiYadav-01/Gym-Tracer (public, branch `main`) |
| **Owner** | Khushi Yadav (`khushiYadav-01`) |
| **Live site** | https://gym-tracker-seven-orpin.vercel.app (Vercel project `gym-tracker`) |
| **Status** | All features below are built, tested in the browser, pushed and deployed. |

The repo is named `Gym-Tracer` (not "Tracker"). That is the name the owner created; leave it unless asked.

## 2. Run it

```bash
python serve.py
```

Then open http://localhost:5180. `serve.py` is a tiny static server that sends `Cache-Control: no-store`, so code edits show up on a normal refresh. There is nothing to install and no build step.

The desktop-app preview is configured as `gym-tracker` in `C:\Users\khush\OneDrive\Desktop\My_Portfolio\.claude\launch.json` (that folder is where earlier sessions were opened; the file is git-ignored there). A session opened directly in `Gym_Tracker` needs its own `.claude/launch.json`:

```json
{
  "version": "0.0.1",
  "configurations": [
    { "name": "gym-tracker", "runtimeExecutable": "python", "runtimeArgs": ["serve.py", "5180"], "port": 5180 }
  ]
}
```

## 3. Rules the owner has set

These came up during the work and must be kept.

1. **Zero running cost.** No server, database, paid API or account. Data stays in the browser.
2. **Commits only as `khushiYadav-01`.** No `Co-Authored-By` lines or any other attribution trailer in commit messages. Check `git config user.name` before committing. A co-author trailer once added a second name to the repo's Contributors list; GitHub's cache would not clear even after the history was rewritten, and the repo had to be deleted and recreated.
3. **One commit per feature, pushed straight away.** Do not batch several features into one push. Fixes found while testing go in their own commit.
4. **Discuss before large changes**, then build. The owner writes in Hinglish and prefers replies in the same style.
5. **Keep it beginner-friendly.** Plain code, small files, comments that say why.

## 4. How it is built

Plain HTML, CSS and JavaScript (ES modules). No framework, no packages, no bundler. The chart and the muscle diagram are hand-drawn SVG.

React + Vite + Tailwind + Recharts was the original plan. It was dropped because `npm install` could not finish on the owner's network (see section 7). Do not reintroduce a build step without asking.

| File | Lines | Job |
|---|---:|---|
| `index.html` | 26 | Page shell: header, nav (Workout / History / Progress), `<main id="view">` |
| `css/style.css` | 866 | All styles. Dark theme, lime accent (`--accent: #a3e635`). Sections are labelled with comments |
| `js/app.js` | 213 | App state, `render()`, and every event handler (event delegation on `#view` and `#nav`) |
| `js/data.js` | 516 | `DAYS` (six days with exercise ids) and `EXERCISES` (name, type, demo, target, assist, tips, avoid) |
| `js/store.js` | 186 | All reading and writing of saved data, plus the exercise catalogue and backup |
| `js/workout.js` | 123 | Workout page: day tabs, exercise cards, set boxes, add-exercise form |
| `js/history.js` | 136 | History page: month calendar, selected-day session card, backup card |
| `js/progress.js` | 142 | Progress page: exercise picker, stats, SVG line chart, session list |
| `js/media.js` | 22 | Form demo (two photos that crossfade when Play is pressed) |
| `js/library.js` | 82 | Exercise library: search, suggestion list, and fetching a picked exercise's form steps |
| `data/library.json` | | 873 exercises (id, name, target, assist, type, equipment), built by `tools/build_library.py` |
| `js/muscles.js` | 89 | Front/back body SVG that highlights target and assisting muscles |
| `js/format.js` | 25 | `niceDate`, `setText`, `escapeHtml` |
| `serve.py` | 24 | Local preview server (no caching) |
| `docs/*.jpg` | | Two screenshots used by the README |

### Rendering model

Each page is a function that returns an HTML string (`workoutView(state)`, `historyView(state)`, `progressView(state)`). `render()` in `app.js` puts that string into `#view`. Clicks and inputs are handled by delegated listeners that look for `data-*` attributes (`data-day`, `data-add-set`, `data-cal-date`, and so on), update `state` or the store, and call `render()`.

One exception: typing in a weight or reps box saves without re-rendering, so the input keeps focus.

Any text a user typed (custom exercise names) must go through `escapeHtml` before it is put in a template.

### App state (`app.js`)

```js
state = {
  view,          // 'workout' | 'history' | 'progress'
  dayId,         // 1-6
  date,          // 'YYYY-MM-DD' being logged on the Workout page
  extraSets,     // { exerciseId: n } empty rows added with "+ Add set"
  progressEx,    // exercise shown on Progress (null = first one with data)
  historyDate,   // date picked on the History calendar (null = latest workout)
  historyMonth,  // 'YYYY-MM' the calendar shows
}
```

### Saved data (`store.js`)

One `localStorage` key, `gym-tracker-v1`:

```js
{
  logs:   { 'YYYY-MM-DD': { exerciseId: [{ w: '5', r: '12' }, ...] } },
  custom: { exerciseId: { name, type, unit?, dayId,       // exercises the user added
            demo?, target?, assist?, tips? } },           // extra fields when picked from the library
  hidden: { dayId: [exerciseId, ...] }                    // exercises removed from a day
}
```

- Values are strings. For `reps` and `time` exercises only `r` is used.
- Exercise `type` is `weight` (kg × reps), `reps`, or `time` (with `unit` `sec` or `min`).
- Removing an exercise only hides it; its logged sessions stay.
- `cable-push-down` is in both Day 1 and Day 5 on purpose, so both days share one history.
- If the shape ever changes, bump the key or add a migration in `read()`, and keep `importData()` in step. `importData()` validates and cleans everything it reads.

## 5. Features (all done)

| Feature | Where |
|---|---|
| Day 1-6 tabs: Chest, Back, Shoulder, Legs, Arms, Core | `workout.js`, `data.js` |
| Form tips: three cues and one mistake to avoid per exercise | `data.js`, `workout.js` |
| Log weight and reps per set for any date, auto-saved; "+ Add set" | `workout.js`, `app.js`, `store.js` |
| "Last time" hint from the previous session | `store.js` `lastSession` |
| Form demo beside each exercise, paused until Play is pressed | `media.js` |
| Target-muscle body diagram (target = lime, assist = dark green) | `muscles.js` |
| History as a month calendar; pick a date to see that day's workout; empty days offer "Log a workout for this date" | `history.js` |
| Progress chart and stats per exercise | `progress.js` |
| Add an exercise by searching the library (photo, target muscles and form steps come with it) or by typing your own name; remove and bring back exercises | `library.js`, `workout.js`, `app.js`, `store.js` |
| Backup: download and restore a JSON file | `history.js`, `store.js` |

Where the exercises came from: Days 1, 4, 5 and 6 follow the owner's own gym card. Day 2 (Back) and Day 3 (Shoulder) are a standard routine, because photos of those two cards were never provided. If the owner sends them, update `DAYS` in `data.js`.

## 6. Known limits

- **Deploys are manual.** The site was deployed on 25 Dec 2026 with the Vercel CLI. The GitHub repo is not connected to Vercel, so a push does not update the live site. To publish changes run `npx vercel@latest deploy --prod --yes` in this folder (the CLI is already signed in), or connect the repo under the project's Git settings on vercel.com. `.vercelignore` keeps `HANDOVER.md`, `README.md`, `LICENSE`, `serve.py` and `docs` off the live site.
- **Data is per browser.** The desktop-app preview pane and Chrome keep separate data. Moving data means using Backup.
- **Demo photos are hot-linked** from the public-domain `free-exercise-db` project through the jsDelivr CDN. They need internet; if one fails to load, the demo hides itself. Only a few of the 35 photos were checked by eye against the exercise name, and machine exercises may show a different machine from the owner's gym.
- **Only library exercises get a demo, muscle diagram and form steps.** An exercise added with a typed name that is not picked from the list has none. Library steps are the database's own English text (longer than the hand-written tips) and have no "Avoid" line. They are downloaded once when the exercise is added and saved with it; if that download fails, the exercise is added without steps. Exercises added before this feature stay plain.
- **The library decides the logging type by guess** (stretching and cardio = timed, body-weight = reps, the rest = weight). The user can change it in the dropdown before pressing Add.
- **Progress charts one number per session:** heaviest weight, most reps, or longest hold. There is no volume or estimated 1-rep-max view.
- **No automated tests.** Everything was checked by hand in the browser.

## 7. Gotchas from earlier sessions

- **npm does not work on this network.** IPv6 is broken and the registry downloads at a few KB/s, so `npm install` and `npm create vite` hang. `curl -4` and `git push` work. This is why the project has no dependencies.
- **Stale files in the browser.** Before `serve.py` existed, Chrome kept old JavaScript and showed the old History page. If a change does not appear, press `Ctrl + Shift + R`.
- **OneDrive folder.** The project lives inside OneDrive; large folders such as `node_modules` would sync slowly. Another reason to stay dependency-free.
- **Git line endings.** Git prints "LF will be replaced by CRLF" warnings on Windows. They are harmless.
- **The GitHub Contributors box is cached** for a long time. See rule 2.

## 8. How changes were verified

1. Start the preview and reload.
2. Put sample data in `localStorage` (back up and restore whatever was there first, so the owner's real entries are never lost).
3. Click through the feature, check the console for errors, and check 375 px mobile width for horizontal overflow.
4. Remove the sample data.
5. Commit and push.

## 9. Ideas not started

None of these were requested; they are here only as candidates.

- Replace Day 2 and Day 3 with the owner's real card.
- Copy the demo photos into the repo so they work offline.
- Rest timer between sets.
- Personal-record badges, weekly streak, volume chart.
- Edit the name of a custom exercise; reorder exercises within a day.

## 10. Commit history at handover

```
dc945ac Add a no-cache preview server so code changes show on refresh
8c2d72e Show history as a calendar where you pick a date to see its workout
78c717d Merge pull request #1 from khushiYadav-01/add-mit-license
ca88d43 Add the MIT license
f8ab580 Redesign README with badges, screenshots and feature tables
cac592d Add screenshots of the workout and progress pages
188bd79 Keep form demo paused until Play is pressed
2cb9c58 Document form demos and muscle diagram in README
d194bab Add target muscle diagram for every exercise
3c29234 Show an animated correct-form demo beside each exercise
046ea8c Dim the placeholder in empty weight and reps boxes
651109a Add README with features and setup
3e824f5 Add backup download and restore for workout data
e1e5c36 Let users add their own exercises and remove ones they skip
72218ba Add progress page with per-exercise chart and stats
ed36686 Add workout history page with per-session details
e276cd4 Log weight and reps per set with auto-save and last-session hint
19b6d25 Add exercises for each day with form tips
877f0df Add page layout and Day 1-6 tabs
```
