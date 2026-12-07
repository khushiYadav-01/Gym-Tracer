import { DAYS, EXERCISES } from './data.js'

const TYPE_LABEL = {
  weight: 'Weight × Reps',
  reps: 'Reps only',
  time: 'Timed',
}

function dayTabs(state) {
  return `<div class="days">${DAYS.map(
    (d) => `
      <button class="day ${d.id === state.dayId ? 'active' : ''}" data-day="${d.id}">
        <small>Day ${d.id}</small><strong>${d.name}</strong>
      </button>`,
  ).join('')}</div>`
}

function formTips(ex) {
  return `
    <details class="tips">
      <summary>Form tips</summary>
      <ol>${ex.tips.map((t) => `<li>${t}</li>`).join('')}</ol>
      <p class="avoid"><strong>Avoid:</strong> ${ex.avoid}</p>
    </details>`
}

function exerciseCard(id, index) {
  const ex = EXERCISES[id]
  return `
    <article class="card">
      <div class="card-head">
        <h3><span class="num">${index + 1}</span>${ex.name}</h3>
        <span class="tag">${TYPE_LABEL[ex.type]}</span>
      </div>
      ${formTips(ex)}
    </article>`
}

export function workoutView(state) {
  const day = DAYS.find((d) => d.id === state.dayId)
  return `
    ${dayTabs(state)}
    <div class="day-head">
      <h2>Day ${day.id} · ${day.name}</h2>
      <p class="muted">${day.focus} · ${day.exercises.length} exercises</p>
    </div>
    <div class="cards">${day.exercises.map(exerciseCard).join('')}</div>`
}
