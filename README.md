# Creative Technologist Portfolio

A portfolio built with **Three.js + custom GLSL shaders**, bundled with **Vite**.
Amber-phosphor CRT aesthetic; the hero is a live field of Lissajous light ribbons.

## Quick start

```bash
npm install
npm run dev       # dev server at http://localhost:3000
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Folder structure

```
portfolio/
├── index.html              # slim HTML shell — sections only, no content
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.js             # entrypoint — wires everything together
    ├── data/               # ✏️ EDIT THESE to personalize the site
    │   ├── site.js         #   name, intro, marquee, about, contact links
    │   ├── projects.js     #   selected work rows
    │   ├── lab.js          #   experiment cards
    │   └── skills.js       #   capability bars
    ├── scripts/
    │   ├── ribbons.js      # Three.js hero scene (Lissajous ribbons)
    │   ├── render.js       # builds DOM sections from the data files
    │   ├── typewriter.js   # hero eyebrow typing effect
    │   └── reveal.js       # scroll-in reveal (IntersectionObserver)
    ├── shaders/
    │   ├── ribbon.vert.glsl
    │   └── ribbon.frag.glsl
    └── styles/
        ├── main.css        # entry — imports the partials below in order
        ├── tokens.css      # design tokens (colors, fonts, rhythm)
        ├── base.css        # reset, scanlines, reveal, reduced motion
        ├── nav.css
        ├── hero.css
        ├── marquee.css
        ├── sections.css    # work / about / lab
        └── footer.css
```

## Personalizing

1. **Content** — everything lives in `src/data/`. Change your name, projects,
   skills, and links there; the markup updates itself.
2. **Colors** — edit the tokens in `src/styles/tokens.css` (`--phos` is the
   amber accent used everywhere).
3. **Animation** — tune `RIBBONS`, `SEGS`, and each ribbon's `drift` in
   `src/scripts/ribbons.js`; the GLSL lives in `src/shaders/`.

## Deploying

`npm run build` outputs a static `dist/` folder — drop it on Netlify, Vercel,
GitHub Pages, or any static host.
