// Dotted globe from the Countries Served card, scaled for the smaller panel.
const degree = Math.PI / 180
const turn = Math.PI * 2
const tilt = 22 * degree
const sinTilt = Math.sin(tilt)
const cosTilt = Math.cos(tilt)

function point(latitude, longitude) {
  const parallel = Math.cos(latitude * degree)
  return [
    parallel * Math.sin(longitude * degree),
    Math.sin(latitude * degree),
    parallel * Math.cos(longitude * degree),
  ]
}

const locations = [[38, -97], [52, -1], [45, -75], [-25, 133], [25, 55], [21, 78]]
  .map(([lat, lon]) => point(lat, lon))

// Sample the existing equirectangular map once. Fewer dots near the poles
// keep the spacing uniform on the sphere.
async function landPoints() {
  const map = new Image()
  map.src = '/earth/earth_day.webp'
  await map.decode()
  const buffer = document.createElement('canvas')
  buffer.width = 720
  buffer.height = 360
  const ctx = buffer.getContext('2d')
  ctx.drawImage(map, 0, 0, 720, 360)
  const { data } = ctx.getImageData(0, 0, 720, 360)
  const land = []
  for (let lat = -60; lat <= 81; lat += 3) {
    const count = Math.round(120 * Math.cos(lat * degree))
    for (let i = 0; i < count; i++) {
      const lon = 360 * i / count - 180
      const pixel = 4 * ((90 - lat) * 2 * 720 + Math.round((lon + 180) * 2))
      if (data[pixel + 2] - data[pixel] < 24) land.push(point(lat, lon))
    }
  }
  return land
}

function gridLines() {
  const lines = []
  for (let lat = -70; lat <= 70; lat += 20) {
    lines.push(Array.from({ length: 73 }, (_, i) => point(lat, i * 5)))
  }
  for (let lon = 0; lon < 360; lon += 30) {
    lines.push(Array.from({ length: 37 }, (_, i) => point(i * 5 - 90, lon)))
  }
  return lines
}

export async function animateGlobe(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const land = await landPoints()
  const lines = gridLines()
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let width, height, radius, cx, cy
  let visible = false
  let elapsed = 0
  let lastFrame = 0
  let frame = 0

  function draw() {
    if (!radius) return
    const angle = -40 * degree + elapsed * turn / 32000
    const sin = Math.sin(angle)
    const cos = Math.cos(angle)
    let x, y
    function project([px, py, pz]) {
      const z = pz * cos - px * sin
      x = cx + (px * cos + pz * sin) * radius
      y = cy - (py * cosTilt - z * sinTilt) * radius
      return z * cosTilt + py * sinTilt
    }

    ctx.clearRect(0, 0, width, height)
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, turn)
    const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
    light.addColorStop(0, '#ffffff')
    light.addColorStop(1, '#eef2ff')
    ctx.fillStyle = light
    ctx.fill()
    ctx.strokeStyle = '#dbe2fe'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.clip()

    ctx.beginPath()
    for (const line of lines) {
      let connected = false
      for (const p of line) {
        if (project(p) <= 0) {
          connected = false
          continue
        }
        if (connected) ctx.lineTo(x, y)
        else ctx.moveTo(x, y)
        connected = true
      }
    }
    ctx.strokeStyle = 'rgba(99,102,241,.19)'
    ctx.lineWidth = 0.6
    ctx.stroke()

    ctx.beginPath()
    for (const p of land) {
      const depth = project(p)
      if (depth <= 0 || y > height + 2) continue
      const size = radius * (0.006 + depth * 0.009)
      ctx.moveTo(x + size, y)
      ctx.arc(x, y, size, 0, turn)
    }
    ctx.fillStyle = '#939ef2'
    ctx.fill()

    for (const [index, p] of locations.entries()) {
      const depth = project(p)
      if (depth <= 0.08) continue
      const pulse = (Math.sin(elapsed * 0.0025 + index * 2) + 1) / 2
      const size = Math.max(1.5, radius * 0.027)
      ctx.strokeStyle = 'rgba(79,70,229,' + (1 - pulse) * 0.65 + ')'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(x, y, size * (1.7 + pulse * 2.4), 0, turn)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(x, y, size, 0, turn)
      ctx.fillStyle = '#4f46e5'
      ctx.fill()
      ctx.strokeStyle = 'white'
      ctx.stroke()
    }
    ctx.restore()
  }

  function rotate(now) {
    if (now - lastFrame >= 32) {
      elapsed += Math.min(now - lastFrame, 80)
      lastFrame = now
      draw()
    }
    frame = requestAnimationFrame(rotate)
  }

  function syncMotion() {
    cancelAnimationFrame(frame)
    if (!visible) return
    draw()
    if (reducedMotion.matches) return
    lastFrame = performance.now()
    frame = requestAnimationFrame(rotate)
  }

  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width
    height = entry.contentRect.height
    const scale = Math.min(devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    radius = Math.min(width * 0.46, height * 0.72)
    cx = width / 2
    cy = Math.max(radius + 3, height * 0.48)
    draw()
  }).observe(canvas)

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncMotion()
  }).observe(canvas)
  reducedMotion.addEventListener('change', syncMotion)
}
