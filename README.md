# Gym Tracker

A simple website to log gym workouts and see progress over time. It is modelled on a paper gym card: six training days, each with a list of exercises and boxes for weight and reps per set.

## Features

- **Six workout days** — Chest, Back, Shoulder, Legs, Arms and Core, each with its recommended exercises.
- **Form demo** — an animated start-to-end photo of the correct form beside every exercise.
- **Target muscles** — a front and back body diagram that highlights the muscles each exercise works.
- **Form tips** — step-by-step cues and the most common mistake for every exercise.
- **Log weight and reps** — per set, for any date. Entries save automatically.
- **Last-time hint** — each exercise shows what you lifted in the previous session.
- **History** — every past session with its sets.
- **Progress** — a chart and stats (latest, best, change since first) per exercise.
- **Your own exercises** — add exercises to a day or remove the ones you skip.
- **Backup** — download your data as a file and restore it on another device.

## How data is stored

Everything is saved in the browser's `localStorage` on your device. There is no server, account or database, so the site costs nothing to run. Use the Backup section on the History page to keep a copy or move to another device.

## Credits

Exercise demo photos are from the public-domain [free-exercise-db](https://github.com/yuhonas/free-exercise-db) project and load from the jsDelivr CDN, so they need an internet connection.

## Run locally

The site is plain HTML, CSS and JavaScript with no dependencies and no build step. Serve the folder with any static server, for example:

```
python -m http.server 5180
```

Then open http://localhost:5180.

## Deploy

Import the repository on [Vercel](https://vercel.com) (or enable GitHub Pages) and deploy it as a static site. No build command or settings are needed.

## Project structure

```
index.html        page shell
css/style.css     all styles
js/data.js        days, exercises and form tips
js/store.js       saving and reading data (localStorage)
js/workout.js     workout page
js/media.js       form demo photos
js/muscles.js     target muscle diagram
js/history.js     history page and backup
js/progress.js    progress page and chart
js/format.js      date and text helpers
js/app.js         navigation and event handling
```
