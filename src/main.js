import './styles/main.css'

import { site } from './data/site.js'
import { renderSite } from './scripts/render.js'
import { initStorm } from './scripts/storm.js'
import { initTypewriter } from './scripts/typewriter.js'
import { initReveal } from './scripts/reveal.js'

renderSite()
initStorm(document.getElementById('gl'))
initTypewriter(document.getElementById('type'), site.eyebrow)
initReveal()
