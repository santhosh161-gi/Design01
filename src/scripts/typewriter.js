/** Types out the hero eyebrow character by character. */
export function initTypewriter (el, text, speed = 34) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text
    return
  }
  let i = 0
  ;(function tick () {
    if (i <= text.length) {
      el.textContent = text.slice(0, i++)
      setTimeout(tick, speed)
    }
  })()
}
