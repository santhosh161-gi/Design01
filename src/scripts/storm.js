/**
 * Hero animation: "Stormy Window" — a moody night scene viewed through
 * a window pane: gradient sky, procedural mountain silhouettes, a moon,
 * streaking rain, raindrops beaded on the glass, and the occasional
 * branching lightning flash. Adapted for a container-sized canvas stack
 * (rather than the full viewport) from Frank Force's "Stormy Window"
 * js1024 2025 entry.
 */
const gray = (l = 0, a = 1) => `hsl(0,0%,${l}%,${a})`

export function initStorm (canvas) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const parent = canvas.parentElement

  function makeLayer () {
    const layer = document.createElement('canvas')
    layer.className = 'storm-layer'
    parent.insertBefore(layer, canvas)
    return layer
  }

  // stacking order, back to front: sky/mountains -> rain -> lightning -> raindrops -> window frame (canvas)
  const canvasBack = makeLayer()
  const canvasRain = makeLayer()
  const canvasBolt = makeLayer()
  const canvasDrops = makeLayer()
  canvasRain.style.mixBlendMode = canvasBolt.style.mixBlendMode = canvasDrops.style.mixBlendMode = 'screen'
  // the lightning layer fades via additive blending (drifting toward white over
  // time) and relies on this inversion to read as a dark backdrop with bright flashes
  canvasBolt.style.filter = 'invert(1)'

  const ctxBack = canvasBack.getContext('2d')
  const ctxRain = canvasRain.getContext('2d')
  const ctxBolt = canvasBolt.getContext('2d')
  const ctxDrops = canvasDrops.getContext('2d')
  const ctxFront = canvas.getContext('2d')

  let w = 0
  let h = 0
  let frame = 0
  let brightness = 0
  let lightningBranch = 0
  let lightningBranchMax = 0

  function drawBackground () {
    // sky gradient
    for (let i = 99; i--;) {
      ctxBack.fillStyle = gray(99 - i)
      ctxBack.fillRect(0, (i / 199) * h, w, -h)
    }

    // moon
    ctxBack.fillStyle = gray(99, 0.5)
    ctxBack.beginPath()
    ctxBack.ellipse((Math.random() * 0.8 + 0.1) * w, 99 + Math.random() * 199, 99, 99, 0, 0, Math.PI * 2)
    ctxBack.fill()

    // mountains: nine ridgelines via a random-walk height offset
    let g = 9
    let dh = 9
    for (let j = 9; j--;) {
      for (let i = 0; i < w; i++) {
        ctxBack.fillStyle = gray(j * 3 + g / 19)
        ctxBack.fillRect(i, h + g - (j / 15 + 0.1) * h, 1, h)
        dh = Math.random() < 0.1 ? Math.random() * 2 - 1 : dh - g / 1e4
        g += dh
      }
    }

    // window mullions on the front layer
    const frameW = 50
    ctxFront.clearRect(0, 0, w, h)
    ctxFront.fillStyle = gray(4)
    ctxFront.fillRect(0, h / 2 - frameW / 2, w, frameW)
    ctxFront.fillRect(w / 2 - frameW / 2, 0, frameW, h)
    ctxFront.fillRect(0, 0, frameW, h)
    ctxFront.fillRect(w, 0, -frameW, h)
    ctxFront.fillRect(0, 0, w, frameW)
    ctxFront.fillRect(0, h, w, -frameW)
  }

  function lightning (x, y, v, z) {
    for (; y < h;) {
      ctxBolt.fillRect((x += v * z), (y += 1 + z / 9), z, z)
      if (Math.random() < 0.1) v = Math.random() - 0.5
      if (lightningBranchMax && ++lightningBranch > 399) {
        lightningBranchMax--
        lightningBranch = 0
        lightning(x, y, v, Math.random() * z * 0.8 + 1)
      }
    }
  }

  function update () {
    // lightning: fade the bolt layer, occasionally strike
    ctxBolt.globalCompositeOperation = 'lighter'
    ctxBolt.fillStyle = gray(2)
    ctxBolt.fillRect(0, 0, w, h)
    ctxBolt.globalCompositeOperation = 'source-over'
    if (Math.random() < 0.003) {
      lightningBranch = 0
      lightningBranchMax = 20
      brightness = 95
      ctxBolt.fillStyle = gray(0, 0.5)
      lightning((Math.random() * 0.8 + 0.1) * w, -500, 0, Math.random() * 9 + 6)
    }

    // rain streaks
    ctxRain.fillStyle = gray((brightness -= 2), 0.4)
    ctxRain.fillRect(0, 0, w, h)
    ctxRain.rotate(-0.2)
    ctxRain.fillStyle = gray(99, 0.2)
    for (let i = 2000; i--;) {
      ctxRain.fillRect(
        Math.sin(i ** 3) * w + w / 2,
        ((2000 + i) / 2) * ((frame / 60) * (1 + Math.sin(i) / 4) + 9) % (h + w / 4),
        Math.sin(i) * 2,
        50
      )
    }
    ctxRain.rotate(0.2)

    // raindrops beaded on the glass
    ctxDrops.fillStyle = gray(0, 0.2)
    ctxDrops.fillRect(0, 0, w, h)
    for (let j = 2; j--;) {
      ctxDrops.fillStyle = gray(30 + 99 * j, 0.1)
      for (let i = 500; i--;) {
        const rx = 3 - j + Math.sin(i + frame / 60) / 2
        ctxDrops.beginPath()
        ctxDrops.ellipse(
          ((i / 500) * w + frame / 9) % w + Math.sin((frame / 99) * ((i % 29) + 9) + i),
          (i ** 3 + (frame * ((i % 29) + 9)) / 9) % h - j * 2,
          rx,
          rx * (Math.sin(i + frame / 60 + 11) + 2),
          0, 0, Math.PI * 2
        )
        ctxDrops.fill()
      }
    }

    frame++
  }

  function resize () {
    w = parent.clientWidth
    h = parent.clientHeight
    for (const layer of [canvasBack, canvasRain, canvasBolt, canvasDrops, canvas]) {
      layer.width = w
      layer.height = h
    }
    drawBackground()
  }
  window.addEventListener('resize', resize)
  resize()

  if (reduceMotion) {
    for (let n = 0; n < 8; n++) update() // seed a still, atmospheric frame
    return
  }

  let acc = 0
  let lastT = 0
  function loop (nowMS) {
    requestAnimationFrame(loop)
    acc = Math.min(acc + (nowMS - lastT), 50)
    lastT = nowMS
    for (; acc >= 0; acc -= 1000 / 60) update()
  }
  requestAnimationFrame(loop)
}
