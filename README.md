<div align="center">

# 🏋️ Gym Tracker

### Your paper gym card, but smarter.

Pick your day, follow the correct form, log your weights and watch yourself get stronger.

### 🔗 [Open the live site](https://gym-tracker-seven-orpin.vercel.app)

<br />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Dependencies](https://img.shields.io/badge/dependencies-0-a3e635?style=flat-square)
![Build step](https://img.shields.io/badge/build_step-none-a3e635?style=flat-square)
![Running cost](https://img.shields.io/badge/running_cost-%E2%82%B90-a3e635?style=flat-square)
![Data](https://img.shields.io/badge/your_data-stays_on_your_device-22d3ee?style=flat-square)
![Exercises](https://img.shields.io/badge/exercises-35-f472b6?style=flat-square)

<br />

<img src="docs/workout.jpg" alt="Workout page showing Squats with a form demo, target muscles, set boxes and form tips" width="85%" />

</div>

<br />

## ✨ What it does

| | Feature | What you get |
|:-:|---|---|
| 📅 | **Six workout days** | Chest, Back, Shoulder, Legs, Arms and Core, each with its recommended exercises |
| 🎬 | **Form demo** | Press **Play** to see the movement from start to end position |
| 💪 | **Target muscles** | A front and back body diagram lights up the muscles each exercise works |
| 📝 | **Form tips** | Three simple cues and the most common mistake to avoid |
| ⚖️ | **Log weight and reps** | Per set, for any date. Entries save as you type |
| ⏮️ | **Last-time hint** | Every exercise shows what you lifted in your previous session |
| 🗓️ | **History calendar** | Pick any date on a calendar to see that day's workout. Workout days are marked |
| 📈 | **Progress** | A chart plus latest, best and change-since-first for each exercise |
| ➕ | **Exercise library** | Search 870+ exercises and add one with its photo, target muscles and form steps, or type your own; remove the ones you skip |
| 💾 | **Backup** | Download your data as a file and restore it on another device |

<br />

## 📈 See your progress

<div align="center">
<img src="docs/progress.jpg" alt="Progress page showing a rising chart of Squat weight across five sessions" width="85%" />
</div>

<br />

## 🗓️ The weekly split

| Day | Focus | Exercises |
|:-:|---|---|
| 🔴 **1** | **Chest** & Triceps | D/B Incline Press · D/B Bench Press · Pec-Dec Fly · M/C Chest Press · Cable Push Down · Cable Overhead Extension |
| 🟠 **2** | **Back** & Rear Delts | Lat Pulldown · Seated Cable Row · Bent-Over Barbell Row · One-Arm D/B Row · Face Pull · Back Extension |
| 🟡 **3** | **Shoulders** & Traps | D/B Shoulder Press · M/C Shoulder Press · D/B Lateral Raise · D/B Front Raise · Reverse Pec-Dec Fly · D/B Shrug |
| 🟢 **4** | **Legs** | Squats · Walking Lunges · Leg Press · Leg Extension · Leg Curl · Calf Raise |
| 🔵 **5** | **Arms** | Cable Bicep Curl · M/C Preacher Curl · Cable Reverse Curl · D/B Double Arm Extension · Cable Push Down · Skull Crushers |
| 🟣 **6** | **Core** | Warm Up · Plank · Leg Raise · Russian Twist · Mountain Climber · Side Plank |

<br />

## 🔒 Where your data lives

Everything is saved in your browser's `localStorage`, on your own device.

- 🚫 No account, no server, no database
- 💸 Nothing to pay for, ever
- 📦 Moving to a new phone? Use **Backup** on the History page

<br />

## 🚀 Run it locally

No install and no build step. Start the small preview server that comes with the project:

```bash
python serve.py
```

Then open **http://localhost:5180**

The live site is hosted on [Vercel](https://vercel.com) as a plain static site with no settings: https://gym-tracker-seven-orpin.vercel.app

<br />

## 🧩 How it is built

```
index.html        page shell
css/style.css     all styles
js/
├── data.js       days, exercises, form tips and target muscles
├── store.js      saving and reading data (localStorage)
├── workout.js    workout page
├── media.js      form demo photos
├── muscles.js    target muscle diagram
├── history.js    history page and backup
├── progress.js   progress page and chart
├── format.js     date and text helpers
└── app.js        navigation and event handling
```

The progress chart and the muscle diagram are hand-drawn SVG, so the site needs no libraries at all.

<br />

## 🙏 Credits

Exercise demo photos come from the public-domain [free-exercise-db](https://github.com/yuhonas/free-exercise-db) project and load from the jsDelivr CDN, so they need an internet connection.

<br />

## 📄 License

Released under the [MIT License](LICENSE). You are free to use, change and share this code.

<br />

<div align="center">

**Made with 💚 by [Khushi Yadav](https://github.com/khushiYadav-01)**

*Train hard. Track harder.*

</div>
