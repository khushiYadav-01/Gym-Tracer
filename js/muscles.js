// A small front-and-back body diagram that lights up the muscles an exercise works.

export const MUSCLE_NAMES = {
  chest: 'Chest',
  shoulders: 'Shoulders',
  biceps: 'Biceps',
  forearms: 'Forearms',
  abs: 'Abs',
  obliques: 'Obliques',
  quads: 'Quads',
  calves: 'Calves',
  traps: 'Traps',
  rearDelts: 'Rear Delts',
  lats: 'Lats',
  lowerBack: 'Lower Back',
  triceps: 'Triceps',
  glutes: 'Glutes',
  hamstrings: 'Hamstrings',
  // Only exercises picked from the library use the four below.
  midBack: 'Middle Back',
  adductors: 'Inner Thigh',
  abductors: 'Outer Hip',
  neck: 'Neck',
}

// Shapes are drawn for the left figure (front view) and shifted right for the back view.
const pair = (shape) => (cx, cy, rx, ry) => [shape(50 - cx, cy, rx, ry), shape(50 + cx, cy, rx, ry)].join('')
const oval = pair((x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`)
const block = pair((x, y, w, h) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2.6}"/>`)

const FRONT = {
  shoulders: oval(20, 37, 8, 7.5),
  chest: block(7, 38, 12.5, 14),
  abs: `<rect x="42.5" y="47" width="15" height="27" rx="4"/>`,
  obliques: block(11, 59, 5, 23),
  biceps: oval(25, 55, 5.2, 10.5),
  forearms: oval(28.5, 79, 4.2, 11.5),
  quads: oval(7.5, 107, 7.5, 20),
  calves: oval(7.5, 149, 5, 14),
  adductors: oval(3.2, 101, 2.8, 12),
  abductors: oval(13.5, 86, 3, 7),
}

const BACK = {
  neck: `<rect x="46" y="21" width="8" height="8" rx="2"/>`,
  traps: `<path d="M38 28 L62 28 L57 44 L50 50 L43 44 Z"/>`,
  rearDelts: oval(20, 37, 8, 7.5),
  lats: `<path d="M36.5 43 L48.5 52 L48.5 68 L39.5 65 Z"/><path d="M63.5 43 L51.5 52 L51.5 68 L60.5 65 Z"/>`,
  midBack: `<rect x="44.5" y="45" width="11" height="22" rx="3"/>`,
  lowerBack: `<rect x="42" y="69" width="16" height="9" rx="3"/>`,
  triceps: oval(25, 55, 5.2, 10.5),
  forearms: oval(28.5, 79, 4.2, 11.5),
  glutes: oval(7.5, 87, 7.8, 8),
  hamstrings: oval(7.5, 112, 7.5, 16),
  calves: oval(7.5, 149, 5, 14),
}

// Head, neck, torso, hands and feet: the parts that are never highlighted.
const BODY = `
  <circle cx="50" cy="14" r="9"/>
  <rect x="46" y="21" width="8" height="8" rx="2"/>
  <rect x="35" y="29" width="30" height="52" rx="9"/>
  ${oval(31, 94, 3.6, 3.6)}
  ${oval(7.5, 130, 4.2, 4.2)}
  ${oval(8, 167, 5.5, 3)}`

function figure(parts, ex, offset, label) {
  const muscles = Object.entries(parts)
    .map(([key, shape]) => {
      const cls = ex.target.includes(key) ? 'target' : assist(ex).includes(key) ? 'assist' : ''
      return `<g class="muscle ${cls}">${shape}</g>`
    })
    .join('')
  return `
    <g transform="translate(${offset} 0)">
      <g class="body">${BODY}</g>
      ${muscles}
      <text x="50" y="184" text-anchor="middle">${label}</text>
    </g>`
}

const assist = (ex) => ex.assist ?? []
const list = (keys) => keys.map((k) => MUSCLE_NAMES[k]).join(', ')

export function muscleMap(ex) {
  if (!ex.target?.length) return ''
  const label = `Target muscles: ${list(ex.target)}${assist(ex).length ? `. Also works: ${list(assist(ex))}` : ''}`
  return `
    <div class="muscles">
      <svg viewBox="0 0 200 188" role="img" aria-label="${label}">
        ${figure(FRONT, ex, 0, 'FRONT')}
        ${figure(BACK, ex, 100, 'BACK')}
      </svg>
      <div class="muscle-text">
        <p><span class="dot target"></span><strong>Target</strong>${list(ex.target)}</p>
        ${assist(ex).length ? `<p><span class="dot assist"></span><strong>Also works</strong>${list(assist(ex))}</p>` : ''}
      </div>
    </div>`
}
