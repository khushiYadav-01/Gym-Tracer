import { escapeHtml } from './format.js'

// Demo photos come from the public-domain free-exercise-db project
// (https://github.com/yuhonas/free-exercise-db), served by the jsDelivr CDN.
// Each exercise has a start photo (0.jpg) and an end photo (1.jpg).
const PHOTOS = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises'

// The demo stays on the start photo until Play is pressed; then the two photos
// fade back and forth, so the movement plays like a short animation.
export function demo(ex) {
  if (!ex.demo) return ''
  const name = escapeHtml(ex.name)
  const img = (n, label, cls) =>
    `<img class="${cls}" src="${PHOTOS}/${ex.demo}/${n}.jpg" alt="${name}: ${label} position" loading="lazy" decoding="async" onerror="this.closest('.demo').hidden = true" />`
  return `
    <figure class="demo">
      ${img(0, 'start', 'frame')}
      ${img(1, 'end', 'frame end')}
      <figcaption>Correct form</figcaption>
      <button class="play" type="button" data-demo-toggle aria-label="Play ${name} demo" aria-pressed="false">▶ Play</button>
    </figure>`
}
