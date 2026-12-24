// Buildings, roads, trees. Nothing here moves except the bits returned in `tick`.
import { THREE, Kit, C, mat, screen } from './kit.js'
import { lin } from './plan.js'
// The signs in the film use the same fonts as the page.
const css = getComputedStyle(document.documentElement)
export const FONT = css.getPropertyValue('--font-rethink') || 'sans-serif',
  MONO = css.getPropertyValue('--font-spline') || 'monospace'
export function sign(
  text,
  w,
  h,
  ink = C.plum,
  bg = null,
  font = FONT,
  size = 0.72,
) {
  const H = 256,
    W = Math.round((H * w) / h),
    t = screen(W, H, (x) => {
      x.clearRect(0, 0, W, H)
      if (bg) {
        x.fillStyle = bg
        x.fillRect(0, 0, W, H)
      }
      x.fillStyle = ink
      x.font = `800 ${H * size}px ${font}`
      x.textAlign = 'center'
      x.textBaseline = 'middle'
      x.fillText(text, W / 2, H * 0.54)
    })
  t.redraw()
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({
      map: t,
      transparent: !bg,
      toneMapped: false,
    }),
  )
}
// Moving belt: a dark bed with slats that slide along it.
export function belt(x0, z0, x1, z1, wide = 1.7, y = 0.9) {
  const g = new THREE.Group(),
    len = Math.hypot(x1 - x0, z1 - z0),
    k = new Kit()
  k.box(wide + 0.3, 0.34, len + 0.3, 'cream', 0, y - 0.44, 0, 0.12)
  k.box(wide, 0.12, len, 'belt', 0, y - 0.14, 0, 0.04)
  for (let i = 0; i <= Math.floor(len / 3); i++)
    for (const s of [-1, 1])
      k.box(
        0.18,
        y - 0.4,
        0.18,
        'mauve',
        s * wide * 0.4,
        0,
        -len / 2 + 0.5 + (i * (len - 1)) / Math.max(1, Math.floor(len / 3)),
      )
  g.add(k.done())
  const n = Math.floor(len / 0.55),
    slats = new THREE.InstancedMesh(
      new THREE.BoxGeometry(wide - 0.16, 0.03, 0.12),
      new THREE.MeshStandardMaterial({ color: '#b77d6b', roughness: 0.8 }),
      n,
    ),
    m = new THREE.Matrix4()
  slats.receiveShadow = true
  g.add(slats)
  g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2)
  g.rotation.y = Math.atan2(x1 - x0, z1 - z0)
  g.userData.run = (d) => {
    for (let i = 0; i < n; i++)
      slats.setMatrixAt(
        i,
        m.makeTranslation(
          0,
          y - 0.015,
          -len / 2 + (((((i * len) / n + d) % len) + len) % len),
        ),
      )
    slats.instanceMatrix.needsUpdate = true
  }
  slats.frustumCulled = false
  return g
}
const gear = (r, n, color) => {
  const s = new THREE.Shape()
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2,
      q = i % 4 < 2 ? r : r * 0.8
    i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(q, 0)
  }
  const h = new THREE.Path()
  h.absarc(0, 0, r * 0.3, 0, 7)
  s.holes.push(h)
  const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.22,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      bevelSegments: 2,
    }),
    m = new THREE.Mesh(g, mat(color))
  m.castShadow = true
  return m
}
export function town() {
  const g = new THREE.Group(),
    k = new Kit(),
    tick = [],
    belts = []
  const lay = (...a) => {
    const b = belt(...a)
    belts.push(b)
    g.add(b)
    return b
  }
  // Main road, two cross roads
  const road = (x, z, w, d) => k.box(w, 0.06, d, 'road', x, 0, z)
  road(0, 6.3, 260, 7)
  for (const x of [-25.5, 21.8]) {
    road(x, -40, 5, 85)
    road(x, 55, 5, 91)
  }
  for (let x = -128; x < 128; x += 3.2)
    if (![-25.5, 21.8].some((q) => Math.abs(x - q) < 4))
      k.box(1.5, 0.03, 0.16, 'mark', x, 0.06, 6.3)
  for (const q of [-25.5, 21.8])
    for (let z = -80; z < 98; z += 3.2)
      if (Math.abs(z - 6.3) > 4.6) k.box(0.16, 0.03, 1.5, 'mark', q, 0.06, z)
  const yard = (x, z, w, d) => k.box(w, 0.08, d, 'yard', x, 0, z, 0)
  yard(-34, -2.6, 13, 10.6)
  yard(-14.5, -2.6, 16, 10.6)
  yard(6.2, -2.8, 25.6, 11)
  yard(32.6, -2.8, 15, 11)
  yard(48.7, -2.8, 15, 11)
  // 1. Studio with a big lamp on the roof
  k.box(7, 3.9, 5, 'cream', -34, 0.08, -4.6, 0.12)
  k.gable(7.8, 2, 6, 'pink', -34, 3.95, -4.6)
  k.box(1.5, 2.5, 0.16, 'rose', -36, 0.1, -2.06, 0.05)
  for (const x of [-33.9, -32]) {
    k.box(1.3, 1.3, 0.14, 'butter', x, 1.5, -2.06, 0.05)
    k.box(1.55, 0.16, 0.36, 'pink', x, 1.34, -2, 0.04)
  }
  k.cyl(0.55, 0.9, 'mauve', -34, 5.55, -4.6, 24)
  k.box(3.2, 0.16, 1.5, 'peach', -37.2, 1.05, 0.3, 0.06)
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box(0.13, 1, 0.13, 'mauve', -37.2 + a * 1.35, 0.08, 0.3 + b * 0.55)
  k.box(1, 0.07, 0.75, 'plum', -37.3, 1.21, 0.4, 0.03)
  k.box(1, 0.72, 0.06, 'plum', -37.3, 1.24, 0, 0.03)
  k.box(0.86, 0.58, 0.03, 'butter', -37.3, 1.31, 0.035)
  k.box(3, 2.1, 0.12, 'white', -29.7, 1, -2.6, 0.05)
  for (const s of [-1.2, 1.2])
    k.box(0.12, 1.2, 0.12, 'mauve', -29.7 + s, 0, -2.6)
  for (const [x, y, w, c] of [
    [-30.4, 2.4, 0.9, 'rose'],
    [-29, 2.4, 0.7, 'mint'],
    [-29.7, 1.7, 1.9, 'lilac'],
    [-30.1, 1.35, 1.1, 'butter'],
  ])
    k.box(w, 0.16, 0.05, c, x, y, -2.52)
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 40, 30),
    new THREE.MeshStandardMaterial({
      color: '#ffe08a',
      emissive: '#ffbf45',
      roughness: 0.3,
    }),
  )
  lamp.position.set(-34, 7.2, -4.6)
  lamp.castShadow = true
  g.add(lamp)
  tick.push((s) => {
    lamp.material.emissiveIntensity =
      0.35 +
      0.45 * Math.sin(Math.min(1, s / 2.2) * Math.PI) +
      0.06 * Math.sin(s * 5)
  })
  // 2. Data yard: databases, a file cabinet, a landing pad
  for (const [x, c] of [
    [-20.2, 'mint'],
    [-17.2, 'lilac'],
  ])
    for (let i = 0; i < 3; i++) {
      k.cyl(1.25, 1.12, c, x, 0.08 + i * 1.3, -5.2, 40)
      k.cyl(1.28, 0.16, 'cream', x, 1.2 + i * 1.3, -5.2, 40)
      k.box(0.34, 0.16, 0.1, 'butter', x + 0.4, 0.6 + i * 1.3, -3.98)
      k.box(0.16, 0.16, 0.1, 'rose', x + 0.02, 0.6 + i * 1.3, -3.95)
    }
  k.box(3.6, 3.9, 1.8, 'peach', -13.4, 0.08, -5.4, 0.1)
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      k.box(
        1.02,
        1.04,
        0.12,
        'cream',
        -14.55 + i * 1.15,
        0.3 + j * 1.2,
        -4.48,
        0.04,
      )
      k.box(
        0.4,
        0.1,
        0.12,
        'mauve',
        -14.55 + i * 1.15,
        0.95 + j * 1.2,
        -4.38,
        0.03,
      )
    }
  k.cyl(1.5, 0.3, 'pink', -9.2, 0.08, -4.8, 40)
  k.cyl(1.15, 0.05, 'cream', -9.2, 0.38, -4.8, 40)
  for (const x of [-18.7, -13.4, -9.2]) lay(x, -3.2, x, 1.5, 1.4, 0.9)
  // 3 and 4. The AI factory, open at the front and top
  k.box(25, 4.9, 0.5, 'cream', 6.2, 0.08, -7.9, 0.1)
  k.box(25.4, 0.45, 0.9, 'lilac', 6.2, 4.85, -7.9, 0.08)
  k.box(0.5, 3.2, 8, 'cream', -6.1, 0.08, -4.2, 0.1)
  k.box(0.9, 0.35, 8.3, 'lilac', -6.1, 3.2, -4.2, 0.06)
  for (const x of [-3, 1.2, 11.4, 15.6]) {
    k.box(2.7, 2, 0.16, 'pink', x, 1.9, -7.64, 0.06)
    k.box(1.18, 1.7, 0.1, 'butter', x - 0.66, 2.05, -7.56, 0.03)
    k.box(1.18, 1.7, 0.1, 'butter', x + 0.66, 2.05, -7.56, 0.03)
  }
  for (const x of [0, 6.2, 12.4]) k.box(0.3, 0.7, 0.3, 'mauve', x, 5.2, -7.9)
  k.box(17, 2, 0.5, 'plum', 6.2, 5.6, -7.9, 0.2)
  const ai = sign(
    'AI Agent Orchestration',
    16.4,
    1.8,
    '#ffdf9a',
    null,
    FONT,
    0.68,
  )
  ai.position.set(6.2, 6.6, -7.63)
  g.add(ai)
  // Names painted on the floor, one per agent; the working one lights up
  const names = [
      ['Validate', -2.35, 1.35, 3],
      ['Plan', 3.55, 1.35, 1.7],
      ['Evaluate', 6.35, 1.35, 3.1],
      ['Improve', 12.35, 1.35, 3],
    ].map(([n, x, z, w]) => {
      const m = sign(n, w, 0.95, '#ffffff', null, FONT, 0.8)
      m.rotation.x = -Math.PI / 2
      m.position.set(x, 0.1, z)
      m.receiveShadow = false
      g.add(m)
      return m
    }),
    dim = new THREE.Color('#cf9076'),
    lit = new THREE.Color('#a8412c')
  tick.push((s, t, act) =>
    names.forEach((m, i) => m.material.color.copy(dim).lerp(lit, act.on[i])),
  )
  // Bin for whatever the validator throws out
  for (const q of [-0.75, 0.75]) {
    k.box(0.12, 1.15, 1.6, 'rose', -4.5 + q, 0.08, -5.1, 0.04)
    k.box(1.6, 1.15, 0.12, 'rose', -4.5, 0.08, -5.1 + q, 0.04)
  }
  k.box(1.4, 0.1, 1.4, 'plum', -4.5, 0.1, -5.1)
  lay(-5, 2.2, -5, -1.4, 1.7, 0.9)
  lay(-5.8, -1.5, 15.4, -1.5, 2.1, 0.9).userData.main = true
  k.box(0.5, 4.6, 0.7, 'rose', 6.4, 0.08, -3.1, 0.1)
  k.box(0.5, 4.6, 0.7, 'rose', 6.4, 0.08, 0.1, 0.1)
  k.box(0.7, 0.6, 4, 'rose', 6.4, 4.55, -1.5, 0.12)
  // 5. Final factory with a saw-tooth roof
  k.box(11, 5.2, 8, 'butter', 32.4, 0.08, -3.9, 0.1)
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Shape()
    s.moveTo(-1.83, 0)
    s.lineTo(1.83, 0)
    s.lineTo(-1.83, 1.9)
    const q = new THREE.ExtrudeGeometry(s, { depth: 8.2, bevelEnabled: false })
    q.translate(0, 0, -4.1)
    k.add(q, 'peach', 28.75 + i * 3.66, 5.28, -3.9)
  }
  for (const x of [35.2, 36.9]) {
    k.cyl(0.5, 4.8, 'rose', x, 5, -6.6, 28, 0.4)
    k.cyl(0.54, 0.4, 'cream', x, 9.5, -6.6, 28)
  }
  k.box(3, 3.5, 0.2, 'mauve', 28.9, 0.08, 0.12, 0.06)
  k.box(2.6, 3.2, 0.24, 'plum', 28.9, 0.08, 0.14, 0.04)
  k.box(3.3, 0.24, 1.1, 'pink', 28.9, 3.7, 0.55, 0.06)
  k.box(0.24, 3.8, 3, 'plum', 37.9, 0.08, -1.5, 0.05)
  k.box(6, 3.5, 0.24, 'plum', 34.2, 1.05, 0.14, 0.14)
  const face = screen(1024, 580, (x, p) => {
    x.fillStyle = '#fff5e9'
    x.fillRect(0, 0, 1024, 580)
    x.font = `600 62px ${MONO}`
    x.textBaseline = 'middle'
    ;[
      ['build', 0],
      ['test', 0.42],
      ['deploy', 0.78],
    ].forEach(([n, a], i) => {
      const on = p >= a,
        ok = p >= [0.42, 0.78, 1][i]
      x.fillStyle = on ? C.plum : '#dcc0b2'
      x.fillText(n, 150, 110 + i * 112)
      x.fillStyle = ok ? '#94a86b' : on ? '#e79c75' : '#f1ded2'
      x.beginPath()
      x.arc(86, 108 + i * 112, 27, 0, 7)
      x.fill()
      if (ok) {
        x.strokeStyle = '#fff'
        x.lineWidth = 9
        x.lineCap = 'round'
        x.beginPath()
        x.moveTo(73, 109 + i * 112)
        x.lineTo(83, 119 + i * 112)
        x.lineTo(100, 98 + i * 112)
        x.stroke()
      }
    })
    x.textAlign = 'right'
    x.fillStyle = C.rose
    x.font = `600 104px ${MONO}`
    x.fillText(Math.round(p * 100) + '%', 964, 220)
    x.textAlign = 'left'
    x.fillStyle = '#f3dccf'
    x.beginPath()
    x.roundRect(60, 456, 904, 58, 29)
    x.fill()
    if (p > 0.02) {
      x.fillStyle = C.rose
      x.beginPath()
      x.roundRect(60, 456, Math.max(58, 904 * p), 58, 29)
      x.fill()
    }
  })
  const fm = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 3.1),
    new THREE.MeshBasicMaterial({ map: face, toneMapped: false }),
  )
  fm.position.set(34.2, 2.8, 0.275)
  g.add(fm)
  let last = -1
  const redo = () => {
    last = -1
  }
  tick.push((s) => {
    const p = s > 20.4 && s < 29 ? Math.round(lin(s, 20.5, 22.6) * 50) / 50 : 0
    if (p !== last) {
      last = p
      face.redraw(p)
    }
  })
  const g1 = gear(1.15, 9, 'pink'),
    g2 = gear(0.78, 6, 'mint')
  g1.position.set(38.05, 6.4, -4.9)
  g2.position.set(38.05, 6.05, -3.1)
  for (const q of [g1, g2]) {
    q.rotation.order = 'YXZ'
    q.rotation.y = Math.PI / 2
    g.add(q)
  }
  k.box(0.3, 3.2, 4.6, 'cream', 37.85, 4.8, -4.2, 0.08)
  tick.push((s, t, act) => {
    const a = t * 0.35 + act.work
    g1.rotation.z = a
    g2.rotation.z = -a * 1.5 + 0.2
  })
  // 6. Display floor
  lay(38.4, -1.5, 41.6, -1.5, 2.3, 0.9)
  for (const [x, z, c] of [
    [46.2, -5.6, 'pink'],
    [52.6, -5.2, 'butter'],
    [45.6, -0.2, 'mint'],
    [51.6, 0, 'rose'],
  ]) {
    k.cyl(2, 0.36, c, x, 0.08, z, 56)
    k.cyl(1.7, 0.12, 'cream', x, 0.44, z, 56)
  }
  // Neighbourhood
  let sd = 19
  const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
    taken = [
      [-34, -2.6, 7, 6],
      [-14.5, -2.6, 8.5, 6],
      [6.2, -2.8, 13.3, 6],
      [32.6, -2.8, 8, 6],
      [48.7, -2.8, 8, 6],
    ],
    free = (x, z, m) =>
      Math.abs(z - 6.3) > 4 + m &&
      Math.abs(x + 25.5) > 3 + m &&
      Math.abs(x - 21.8) > 3 + m &&
      taken.every(
        ([a, b, w, d]) => Math.abs(x - a) > w + m || Math.abs(z - b) > d + m,
      )
  const roofs = ['paleRoof', 'pink', 'lilac', 'peach', 'mint', 'butter']
  for (let i = 0; i < 1400 && taken.length < 62; i++) {
    const x = r() * 170 - 85,
      z = r() * 84 - 46,
      w = 4.5 + r() * 3.5,
      d = 4 + r() * 3,
      h = z > 0 ? 1.8 + r() * 1.4 : 2.4 + r() * 4.2
    if (
      !free(x, z, Math.max(w, d) / 2 + 1.2) ||
      (x > -48 && x < -28 && z < -4 && z > -21)
    )
      continue
    taken.push([x, z, w / 2 + 0.6, d / 2 + 0.6])
    const c = roofs[Math.floor(r() * 6)]
    k.box(w, h, d, 'pale', x, 0, z, 0.1)
    r() < 0.55
      ? k.gable(w + 0.5, 1.2 + r() * 0.5, d + 0.5, c, x, h - 0.05, z)
      : k.box(w + 0.35, 0.35, d + 0.35, c, x, h, z, 0.08)
  }
  const spots = []
  for (let i = 0; i < 2600 && spots.length < 230; i++) {
    const x = r() * 180 - 90,
      z = r() * 90 - 48
    if (
      free(x, z, 1) &&
      spots.every((q) => Math.hypot(q[0] - x, q[1] - z) > 2.3)
    )
      spots.push([x, z])
  }
  for (const p of [
    [-39.8, -5],
    [-28.6, -6.8],
    [-22.8, 0.6],
    [19.4, -6.6],
    [57.6, -5.6],
    [-39.4, 1.4],
  ])
    spots.push(p)
  for (const [x, z] of spots) {
    const h = 0.75 + r() * 0.6,
      c = ['leafA', 'leafB', 'leafA', 'leafC'][Math.floor(r() * 4)]
    k.cyl(0.14, 1.1 * h, 'trunk', x, 0, z, 8)
    r() < 0.6
      ? k.add(new THREE.SphereGeometry(1 * h, 16, 12), c, x, 1.8 * h, z)
      : k.add(new THREE.ConeGeometry(0.95 * h, 2.6 * h, 14), c, x, 2.2 * h, z)
  }
  g.add(k.done())
  return {
    g,
    redo,
    tick: (s, t, act) => {
      tick.forEach((f) => f(s, t, act))
      belts.forEach((b) => b.userData.run(b.userData.main ? act.belt : t * 3.2))
    },
  }
}
