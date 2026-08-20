/**
 * Renders data-driven sections (work, lab, skills, marquee, contact)
 * so all content edits happen in src/data/, never in markup.
 */
import { site } from '../data/site.js'
import { projects } from '../data/projects.js'
import { lab } from '../data/lab.js'
import { skills } from '../data/skills.js'

const el = (tag, className, html) => {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (html !== undefined) node.innerHTML = html
  return node
}

export function renderSite () {
  /* identity */
  document.querySelector('.nav-name').textContent = site.name
  document.querySelector('.hero-sub').innerHTML = site.intro.replace(
    'engineering and visual craft',
    '<strong>engineering and visual craft</strong>'
  )

  /* marquee */
  const track = document.getElementById('marquee')
  track.innerHTML = site.marquee.map(w => `${w} <b>//</b>`).join(' ') + '&nbsp;'
  track.innerHTML += track.innerHTML // duplicate for a seamless loop

  /* work */
  const workList = document.getElementById('work-list')
  projects.forEach(p => {
    const row = el('div', 'work-row reveal')
    row.setAttribute('role', 'link')
    row.tabIndex = 0
    row.append(
      el('span', 'work-year', String(p.year)),
      (() => {
        const body = el('div')
        body.append(el('h3', 'work-title', p.title), el('p', 'work-desc', p.desc))
        return body
      })(),
      (() => {
        const tags = el('div', 'work-tags')
        p.tags.forEach(t => tags.append(el('span', 'tag', t)))
        return tags
      })()
    )
    workList.append(row)
  })

  /* about */
  document.querySelector('.about-lede').innerHTML =
    site.about.lede.replace(site.about.ledeAccent, `<em>${site.about.ledeAccent}</em>`)
  document.querySelector('.about-body').textContent = site.about.body

  const capList = document.getElementById('cap-list')
  skills.forEach(s => {
    const cap = el('div', 'cap')
    cap.append(
      document.createTextNode(s.name + ' '),
      (() => {
        const bar = el('span', 'bar')
        bar.style.setProperty('--lvl', s.level)
        bar.append(el('i'))
        return bar
      })(),
      el('span', null, s.badge)
    )
    capList.append(cap)
  })

  /* lab */
  const labGrid = document.getElementById('lab-grid')
  lab.forEach(x => {
    const card = el('div', 'lab-card')
    card.append(
      el('span', 'lab-glyph', x.glyph),
      el('h3', 'lab-name', x.name),
      el('p', 'lab-desc', x.desc)
    )
    labGrid.append(card)
  })

  /* contact */
  const footLinks = document.getElementById('foot-links')
  site.contact.links.forEach(l => {
    const a = el('a', null, l.label)
    a.href = l.href
    if (!l.href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener' }
    footLinks.append(a)
  })
  footLinks.append(el('span', 'foot-note', `© ${new Date().getFullYear()} — CANVAS 2D`))
  document.getElementById('foot-mail').href = `mailto:${site.contact.email}`
}
