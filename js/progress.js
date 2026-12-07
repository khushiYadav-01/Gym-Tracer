import { DAYS } from './data.js'
import { exerciseHistory, getExercise, allDayExercises } from './store.js'
import { niceDate, setText, escapeHtml } from './format.js'

// What we chart for each exercise type: the best set of the session.
function metric(ex) {
  if (ex.type === 'weight') return { unit: 'kg', label: 'Heaviest weight', value: (s) => Number(s.w) || 0 }
  if (ex.type === 'time') return { unit: ex.unit, label: 'Longest hold', value: (s) => Number(s.r) || 0 }
  return { unit: 'reps', label: 'Most reps', value: (s) => Number(s.r) || 0 }
}

function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

const trim = (n) => String(Math.round(n * 100) / 100)

// A small line chart drawn as plain SVG, so the site needs no chart library.
function lineChart(points, unit) {
  const W = 640
  const H = 260
  const pad = { top: 16, right: 20, bottom: 30, left: 44 }
  const values = points.map((p) => p.value)
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (min === max) {
    min = Math.max(0, min - 1)
    max = max + 1
  }
  const span = max - min
  min = Math.max(0, min - span * 0.15)
  max = max + span * 0.15

  const innerW = W - pad.left - pad.right
  const innerH = H - pad.top - pad.bottom
  const x = (i) => pad.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW)
  const y = (v) => pad.top + innerH - ((v - min) / (max - min)) * innerH

  const grid = [0, 1, 2, 3, 4]
    .map((i) => {
      const v = min + ((max - min) * i) / 4
      return `
        <line x1="${pad.left}" x2="${W - pad.right}" y1="${y(v)}" y2="${y(v)}" stroke="#27272a" />
        <text x="${pad.left - 8}" y="${y(v) + 4}" text-anchor="end">${trim(v)}</text>`
    })
    .join('')

  // Label at most 6 dates so they never overlap.
  const step = Math.ceil(points.length / 6)
  const dates = points
    .map((p, i) =>
      i % step === 0 || i === points.length - 1
        ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${shortDate(p.date)}</text>`
        : '',
    )
    .join('')

  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5"><title>${niceDate(p.date)}: ${trim(p.value)} ${unit}</title></circle>`,
    )
    .join('')

  return `
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Progress chart">
      ${grid}${dates}
      <path d="${path}" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
      <g fill="#a3e635" stroke="#18181b" stroke-width="2">${dots}</g>
    </svg>`
}

function exerciseSelect(selected) {
  const groups = DAYS.map((day) => {
    const options = allDayExercises(day.id)
      .map((id) => {
        const count = exerciseHistory(id).length
        return `<option value="${id}" ${id === selected ? 'selected' : ''}>${escapeHtml(getExercise(id).name)}${count ? ` (${count})` : ''}</option>`
      })
      .join('')
    return `<optgroup label="Day ${day.id} · ${day.name}">${options}</optgroup>`
  }).join('')
  return `<select class="select" id="progress-exercise">${groups}</select>`
}

// Open on an exercise that already has data, if there is one.
export function defaultExercise() {
  for (const day of DAYS) {
    const id = allDayExercises(day.id).find((exId) => exerciseHistory(exId).length)
    if (id) return id
  }
  return DAYS[0].exercises[0]
}

export function progressView(state) {
  const exId = getExercise(state.progressEx) ? state.progressEx : defaultExercise()
  const ex = getExercise(exId)
  const m = metric(ex)
  const history = exerciseHistory(exId)
  const points = history.map((h) => ({ date: h.date, value: Math.max(...h.sets.map(m.value)) }))

  const head = `
    <h2 class="section-title">Progress</h2>
    <label class="date" style="margin:10px 0 14px">
      <span>Exercise</span>
      ${exerciseSelect(exId)}
    </label>`

  if (!points.length) {
    return `${head}<div class="empty">No entries for ${escapeHtml(ex.name)} yet. Log it on the Workout page to see your progress.</div>`
  }

  const first = points[0].value
  const latest = points[points.length - 1].value
  const best = Math.max(...points.map((p) => p.value))
  const change = latest - first
  const changeText = `${change > 0 ? '+' : ''}${trim(change)} ${m.unit}`

  const rows = [...history]
    .reverse()
    .map((h) => `<li><span>${niceDate(h.date)}</span><span>${h.sets.map((s) => setText(ex, s)).join(' · ')}</span></li>`)
    .join('')

  return `
    ${head}
    <div class="stats">
      <div class="stat"><small>Sessions</small><strong>${points.length}</strong></div>
      <div class="stat"><small>Latest</small><strong>${trim(latest)} ${m.unit}</strong></div>
      <div class="stat"><small>Best</small><strong>${trim(best)} ${m.unit}</strong></div>
      <div class="stat"><small>Since first</small><strong class="${change > 0 ? 'up' : change < 0 ? 'down' : ''}">${changeText}</strong></div>
    </div>
    <article class="card" style="margin-top:12px">
      <p class="muted" style="margin:0 0 6px">${m.label} per session (${m.unit})</p>
      ${lineChart(points, m.unit)}
    </article>
    <article class="card" style="margin-top:12px">
      <h3 style="margin:0;font-size:15px">All sessions</h3>
      <ul class="rows">${rows}</ul>
    </article>`
}
