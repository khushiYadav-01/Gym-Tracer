import { workoutView } from './workout.js'
import { historyView, historySelection, shiftMonth } from './history.js'
import { progressView } from './progress.js'
import {
  setValue,
  deleteSession,
  today,
  getExercise,
  addExercise,
  hideExercise,
  restoreDay,
  exportData,
  importData,
  sessionDates,
} from './store.js'
import { niceDate } from './format.js'
import { loadLibrary, searchLibrary, libraryExercise, suggestionList, libraryDetails } from './library.js'

const state = {
  view: 'workout',
  dayId: 1,
  date: today(),
  extraSets: {}, // extra empty set rows added with "+ Add set", per exercise
  progressEx: null, // exercise shown on the Progress page
  historyDate: null, // date picked on the History calendar (null = latest workout)
  historyMonth: null, // month the History calendar is showing
}

const viewEl = document.getElementById('view')
const navEl = document.getElementById('nav')

const views = {
  workout: () => workoutView(state),
  history: () => historyView(state),
  progress: () => progressView(state),
}

function render() {
  for (const btn of navEl.querySelectorAll('button')) {
    btn.classList.toggle('active', btn.dataset.view === state.view)
  }
  viewEl.innerHTML = views[state.view]()
}

navEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-view]')
  if (!btn) return
  state.view = btn.dataset.view
  render()
})

viewEl.addEventListener('click', (e) => {
  const dayBtn = e.target.closest('[data-day]')
  if (dayBtn) {
    state.dayId = Number(dayBtn.dataset.day)
    state.extraSets = {}
    render()
    return
  }

  const play = e.target.closest('[data-demo-toggle]')
  if (play) {
    const playing = play.closest('.demo').classList.toggle('playing')
    play.textContent = playing ? '❚❚ Pause' : '▶ Play'
    play.setAttribute('aria-pressed', String(playing))
    return
  }

  // Picking an exercise from the library list fills the add-exercise form.
  const pick = e.target.closest('[data-lib-pick]')
  if (pick) {
    const row = libraryExercise(pick.dataset.libPick)
    const form = pick.closest('form')
    if (!row || !form) return
    form.elements.name.value = row.name
    form.elements.lib.value = row.id
    form.elements.type.value = row.type
    showSuggestions(form, '')
    const note = form.querySelector('#lib-note')
    note.textContent = 'Photo, target muscles and form steps will be added with it.'
    note.hidden = false
    return
  }

  const addSet = e.target.closest('[data-add-set]')
  if (addSet) {
    const exId = addSet.dataset.addSet
    state.extraSets[exId] = (state.extraSets[exId] ?? 0) + 1
    render()
    return
  }

  const remove = e.target.closest('[data-remove-ex]')
  if (remove) {
    const exId = remove.dataset.removeEx
    const name = getExercise(exId)?.name ?? 'this exercise'
    if (confirm(`Remove ${name} from this day? Your logged sessions stay in History.`)) {
      hideExercise(state.dayId, exId)
      render()
    }
    return
  }

  const restore = e.target.closest('[data-restore-day]')
  if (restore) {
    restoreDay(state.dayId)
    render()
    return
  }

  const calDate = e.target.closest('[data-cal-date]')
  if (calDate) {
    state.historyDate = calDate.dataset.calDate
    state.historyMonth = state.historyDate.slice(0, 7)
    render()
    return
  }

  const calNav = e.target.closest('[data-cal-nav]')
  if (calNav) {
    state.historyMonth = shiftMonth(historySelection(state).month, Number(calNav.dataset.calNav))
    render()
    return
  }

  if (e.target.closest('[data-cal-today]')) {
    state.historyDate = today()
    state.historyMonth = today().slice(0, 7)
    render()
    return
  }

  // "Log a workout for this date" on an empty day opens the Workout page on that date.
  const logDate = e.target.closest('[data-log-date]')
  if (logDate) {
    state.date = logDate.dataset.logDate
    state.extraSets = {}
    state.view = 'workout'
    render()
    window.scrollTo(0, 0)
    return
  }

  if (e.target.closest('[data-export]')) {
    const url = URL.createObjectURL(new Blob([exportData()], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `gym-tracker-backup-${today()}.json`
    link.click()
    URL.revokeObjectURL(url)
    return
  }

  const del = e.target.closest('[data-delete-session]')
  if (del) {
    const date = del.dataset.deleteSession
    if (confirm(`Delete the session of ${niceDate(date)}? This cannot be undone.`)) {
      deleteSession(date)
      state.historyDate = date // stay on the same day, now shown as empty
      render()
    }
  }
})

// The list of library exercises under the name box. It is updated in place,
// because redrawing the page would take the cursor out of the box.
function showSuggestions(form, query) {
  const box = form.querySelector('#lib-suggestions')
  const rows = searchLibrary(query)
  box.innerHTML = suggestionList(rows)
  box.hidden = rows.length === 0
}

// Fetch the library the first time the name box is used.
viewEl.addEventListener('focusin', (e) => {
  if (e.target.closest('#add-exercise')) loadLibrary()
})

// Save each weight / reps box as it is typed, without redrawing the page.
viewEl.addEventListener('input', (e) => {
  const nameBox = e.target.closest('#add-exercise input[name="name"]')
  if (nameBox) {
    // Typing after a pick means the name is the user's own again.
    nameBox.form.elements.lib.value = ''
    nameBox.form.querySelector('#lib-note').hidden = true
    const typed = nameBox.value
    loadLibrary().then(() => {
      if (nameBox.isConnected && nameBox.value === typed) showSuggestions(nameBox.form, typed)
    })
    return
  }

  const input = e.target.closest('input[data-ex]')
  if (!input) return
  const value = input.value.trim()
  if (value !== '' && !(Number(value) >= 0)) return
  const ok = setValue(state.date, input.dataset.ex, Number(input.dataset.set), input.dataset.field, value)
  const note = document.getElementById('save-note')
  if (note) {
    note.textContent = ok ? 'Saved ✓' : 'Could not save — browser storage is blocked or full.'
    note.classList.toggle('error', !ok)
  }
})

viewEl.addEventListener('submit', async (e) => {
  if (e.target.id !== 'add-exercise') return
  e.preventDefault()
  const form = new FormData(e.target)
  const name = String(form.get('name')).trim()
  if (!name) return
  const dayId = state.dayId
  const button = e.target.querySelector('button[type="submit"]')
  if (button.disabled) return
  let details = {}
  if (form.get('lib')) {
    // The form steps are downloaded before the exercise is saved.
    button.disabled = true
    button.textContent = 'Adding…'
    details = await libraryDetails(String(form.get('lib')))
  }
  addExercise(dayId, name, form.get('type'), details)
  render()
})

async function restoreBackup(file) {
  const showNote = (text, isError) => {
    const note = document.getElementById('backup-note')
    if (!note) return
    note.textContent = text
    note.classList.toggle('error', isError)
  }
  const existing = sessionDates().length
  if (existing && !confirm(`Restoring replaces the ${existing} session${existing === 1 ? '' : 's'} saved in this browser. Continue?`)) return
  try {
    const count = importData(await file.text())
    state.progressEx = null
    state.historyDate = null
    state.historyMonth = null
    render()
    showNote(`Restored ${count} session${count === 1 ? '' : 's'} from the backup.`, false)
  } catch {
    showNote('That file is not a Gym Tracker backup, so nothing was changed.', true)
  }
}

viewEl.addEventListener('change', (e) => {
  if (e.target.id === 'import-file') {
    const file = e.target.files[0]
    e.target.value = ''
    if (file) restoreBackup(file)
    return
  }

  if (e.target.id === 'progress-exercise') {
    state.progressEx = e.target.value
    render()
    return
  }
  if (e.target.id === 'workout-date' && e.target.value) {
    state.date = e.target.value > today() ? today() : e.target.value
    state.extraSets = {}
    render()
  }
})

render()
