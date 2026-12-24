// Everything that acts: trucks, crates, robot arms, the work itself and the finished products.
import { THREE, Kit, C, mat, screen } from './kit.js'
import { LOOP, BEATS, clamp, lerp, ease, seg, lin, back } from './plan.js'
import { MONO, FONT } from './set.js'
const V3 = THREE.Vector3,
  TAU = Math.PI * 2,
  shade = (m) => ((m.castShadow = m.receiveShadow = true), m),
  hash = (i, k = 1) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
    return x - Math.floor(x)
  }
const flatbed = (c, c2) => {
  const k = new Kit()
  k.box(2.1, 0.24, 5.9, 'mauve', 0, 0.5, -0.2, 0.06)
  k.box(2.3, 0.16, 3.9, 'cream', 0, 0.76, -1.1, 0.04)
  for (const s of [-1, 1])
    k.box(0.12, 0.34, 3.9, c2, s * 1.14, 0.84, -1.1, 0.04)
  k.box(2.3, 0.34, 0.12, c2, 0, 0.84, -3.02, 0.04)
  k.box(2.3, 1.1, 0.14, c2, 0, 0.84, 0.86, 0.05)
  k.box(2.1, 1.95, 1.7, c, 0, 0.6, 1.85, 0.24)
  k.box(1.76, 0.8, 0.1, 'plum', 0, 1.45, 2.67, 0.05)
  for (const s of [-1, 1]) {
    k.box(0.08, 0.7, 0.85, 'plum', s * 1.03, 1.5, 1.95, 0.03)
    k.box(0.34, 0.2, 0.08, 'butter', s * 0.68, 0.86, 2.7, 0.03)
  }
  const o = new THREE.Group()
  o.add(k.done())
  const wh = []
  for (const s of [-1, 1])
    for (const z of [1.8, -1.1, -2.2]) {
      const q = new THREE.Group(),
        w = new Kit()
      w.wheel(0.46, 0.34, 0, 0, 0)
      w.add(
        new THREE.CylinderGeometry(0.2, 0.2, 0.38, 6),
        'cream',
        0,
        0,
        0,
        0,
        0,
        Math.PI / 2,
      )
      q.add(w.done())
      q.position.set(s * 0.95, 0.46, z)
      o.add(q)
      wh.push(q)
    }
  o.userData.wh = wh
  return o
}
const van = (c) => {
  const k = new Kit()
  k.box(1.6, 1.25, 3.2, c, 0, 0.42, 0, 0.2)
  k.box(1.42, 0.62, 1.7, 'cream', 0, 1.35, -0.35, 0.18)
  k.box(1.3, 0.5, 0.08, 'plum', 0, 1.15, 1.42, 0.03)
  for (const s of [-1, 1])
    for (const z of [1, -1]) k.wheel(0.34, 0.24, s * 0.72, 0.34, z)
  return k.done()
}
// Two-link arm with a real reach calculation: give it a point and it works out its own joints.
function robot(x, z, color, tool) {
  const L1 = 2.75,
    L2 = 2.75,
    H = 1.55,
    o = new THREE.Group()
  o.position.set(x, 0.08, z)
  const b = new Kit()
  b.cyl(0.95, 0.35, 'mauve', 0, 0, 0, 40)
  b.cyl(0.7, 0.75, 'cream', 0, 0.35, 0, 40, 0.58)
  o.add(b.done())
  const turn = new THREE.Group(),
    up = new THREE.Group(),
    fore = new THREE.Group(),
    hand = new THREE.Group(),
    t = new Kit(),
    u = new Kit(),
    f = new Kit(),
    h = new Kit()
  t.cyl(0.56, 0.4, color, 0, 1.05, 0, 40)
  t.add(
    new THREE.CylinderGeometry(0.42, 0.42, 0.95, 32),
    'plum',
    0,
    H,
    0,
    0,
    0,
    Math.PI / 2,
  )
  turn.add(t.done())
  up.position.y = H
  for (const s of [-1, 1])
    u.box(0.2, 0.56, L1 + 0.5, color, s * 0.3, -0.28, L1 / 2, 0.09)
  u.add(
    new THREE.CylinderGeometry(0.36, 0.36, 0.86, 32),
    'plum',
    0,
    0,
    L1,
    0,
    0,
    Math.PI / 2,
  )
  up.add(u.done())
  fore.position.z = L1
  f.box(0.36, 0.44, L2 + 0.2, 'cream', 0, -0.22, L2 / 2, 0.1)
  f.box(0.4, 0.2, 0.9, color, 0, -0.1, L2 * 0.45, 0.06)
  f.add(
    new THREE.CylinderGeometry(0.25, 0.25, 0.56, 28),
    'plum',
    0,
    0,
    L2,
    0,
    0,
    Math.PI / 2,
  )
  fore.add(f.done())
  hand.position.z = L2
  h.add(
    new THREE.CylinderGeometry(0.17, 0.17, 0.5, 20),
    'mauve',
    0,
    0,
    0.3,
    Math.PI / 2,
  )
  const spin = new THREE.Group()
  if (tool === 'grip') {
    h.box(0.86, 0.2, 0.2, 'plum', 0, -0.1, 0.56, 0.05)
    hand.add(h.done())
    const fk = [-1, 1].map((s) => {
      const q = new Kit()
      q.box(0.12, 0.34, 0.5, 'plum', 0, -0.17, 0.82, 0.04)
      const m = q.done()
      hand.add(m)
      m.userData.s = s
      return m
    })
    o.userData.grip = (g) =>
      fk.forEach((m) => {
        m.position.x = m.userData.s * lerp(0.62, 0.4, g)
      })
  } else {
    hand.add(h.done())
    const q = new Kit()
    q.add(
      new THREE.CylinderGeometry(0.5, 0.5, 0.16, 32),
      'rose',
      0,
      0,
      0.62,
      Math.PI / 2,
    )
    q.add(
      new THREE.CylinderGeometry(0.4, 0.4, 0.1, 6),
      'butter',
      0,
      0,
      0.74,
      Math.PI / 2,
    )
    spin.add(q.done())
    hand.add(spin)
  }
  up.add(fore)
  fore.add(hand)
  turn.add(up)
  o.add(turn)
  const TOOL = 0.98
  // dir is the way the tool points: 'down', or a level heading toward the work.
  o.userData.reach = (p, level = 0) => {
    const dx = p.x - x,
      dz = p.z - z,
      yaw = Math.atan2(dx, dz),
      pitch = lerp(-Math.PI / 2, 0, level),
      r = Math.max(0.6, Math.hypot(dx, dz) - Math.cos(pitch) * TOOL),
      y = p.y - Math.sin(pitch) * TOOL - H - 0.08,
      d = Math.min(L1 + L2 - 0.02, Math.max(1.1, Math.hypot(r, y))),
      a =
        Math.atan2(y, r) +
        Math.acos(clamp((d * d + L1 * L1 - L2 * L2) / (2 * d * L1), -1, 1)),
      b2 = Math.atan2(
        Math.sin(Math.atan2(y, r)) * d - Math.sin(a) * L1,
        Math.cos(Math.atan2(y, r)) * d - Math.cos(a) * L1,
      )
    turn.rotation.y = yaw
    up.rotation.x = -a
    fore.rotation.x = a - b2
    hand.rotation.x = b2 - pitch
  }
  o.userData.spin = spin
  return o
}
const bulb = (s = 1) => {
  const g = new THREE.Group(),
    m = shade(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.42 * s, 32, 24),
        new THREE.MeshStandardMaterial({
          color: '#ffe08a',
          emissive: '#ffb93a',
          emissiveIntensity: 0.5,
          roughness: 0.3,
        }),
      ),
    ),
    k = new Kit()
  k.cyl(0.2 * s, 0.26 * s, 'mauve', 0, -0.62 * s, 0, 20)
  g.add(m, k.done())
  return g
}
export function cast() {
  const g = new THREE.Group(),
    v = new V3(),
    w = new V3(),
    w1 = new V3(),
    UP = new V3(0, 1, 0),
    P0 = new V3(),
    P1 = new V3(),
    A = flatbed('rose', 'peach'),
    B = flatbed('mint', 'butter')
  g.add(A, B)
  // Truck timetable: [leave, arrive, from, to]. They pull out to the far lane to pass each other.
  const runA = [
      [-4.6, 0, -95, -32],
      [2.7, 4.5, -32, -14.4],
      [7.5, 8.9, -14.4, -4],
      [10.8, 17.4, -4, 105],
      [26.4, 31, -95, -32],
    ],
    runB = [
      [9.4, 16.9, -95, 16.4],
      [18.1, 19.8, 16.4, 28.4],
      [20.9, 27.6, 28.4, 105],
    ]
  const where = (run, s) => {
    let q = run[0],
      x = q[2]
    for (const r of run)
      if (s >= r[0]) {
        q = r
        x = lerp(
          r[2],
          r[3],
          r[2] < -60
            ? 1 - (1 - lin(s, r[0], r[1])) ** 2.2
            : r[3] > 60
              ? lin(s, r[0], r[1]) ** 1.9
              : seg(s, r[0], r[1]),
        )
      }
    const a =
      q[2] < -60
        ? ease(clamp((q[3] - x) / 11))
        : q[3] > 60
          ? ease(clamp((x - q[2]) / 11))
          : 0
    return [x, lerp(4.6, 8.1, a)]
  }
  const drive = (o, run, s) => {
    const [x, z] = where(run, s),
      [x2, z2] = where(run, s + 0.06),
      h = x2 - x > 0.002 ? Math.atan2(x2 - x, z2 - z) : Math.PI / 2
    o.position.set(x, 0.06, z)
    o.rotation.y = h
    for (const q of o.userData.wh) q.rotation.x = x / 0.46
    o.visible = x > -94 && x < 104
  }
  const on = (o, x, y, z, out) =>
      out.set(x, y, z).applyAxisAngle(UP, o.rotation.y).add(o.position),
    hop = (a, b, k, h, out) => {
      const e = ease(k)
      out.lerpVectors(a, b, e)
      out.y += Math.sin(Math.PI * e) * h
      return out
    }
  // Six sources arrive. Number 5 is noise, and the validator throws it out; number 6 is the idea itself.
  const BAD = 5,
    KIND = [
      ['.csv', 'mint'],
      ['.json', 'pink'],
      ['.pdf', 'peach'],
      ['.sql', 'lilac'],
      ['.xml', 'butter'],
      ['.tmp', 'pale'],
    ],
    cut = [new THREE.Plane(new V3(-1, 0, 0), 6.4)],
    keep = [new THREE.Plane(new V3(1, 0, 0), -6.4)]
  const cg = new THREE.BoxGeometry(0.94, 0.94, 0.94),
    crates = KIND.map(([n, c]) => {
      const t = screen(256, 256, (x) => {
        x.fillStyle = C[c]
        x.fillRect(0, 0, 256, 256)
        x.strokeStyle = n === '.tmp' ? '#cbb5a4' : '#fff6ea'
        x.lineWidth = 22
        x.strokeRect(11, 11, 234, 234)
        x.fillStyle = C.plum
        x.font = `700 68px ${MONO}`
        x.textAlign = 'center'
        x.textBaseline = 'middle'
        x.fillText(n, 128, 134)
      })
      t.redraw()
      const m = shade(
        new THREE.Mesh(
          cg,
          new THREE.MeshStandardMaterial({
            map: t,
            roughness: 0.85,
            clippingPlanes: cut,
          }),
        ),
      )
      g.add(m)
      return m
    })
  const orb = bulb(1.15)
  g.add(orb)
  const SRC = [-18.7, -13.4, -9.2],
    STACK = 3,
    PX = -0.4,
    VX = -2.6,
    slotT = (i) => [
      i % 2 ? 0.52 : -0.52,
      1.33,
      [-2.45, -1.42, -0.39][Math.floor(i / 2)],
    ],
    slotW = (j, x) =>
      v.set(x + (j % 2 ? 0.48 : -0.48), 1.38 + Math.floor(j / 2) * 0.95, -1.5),
    idT = (i, s) =>
      i < 6 ? slotT(i) : [0, lerp(1.45, 3.25, seg(s, 4.5, 6)), -1.42]
  const FAR = (i) => (i % 3 === 2 ? 0.25 : 0),
    LOAD = (i) => 4.6 + i * 0.36 - FAR(i),
    DROP = (i) => 9 + i * 0.22,
    rank = (i) => (i < BAD ? i : i === 6 ? 5 : 4.55),
    PICKJ = (j) => 11 + j * 0.4,
    pickAt = (i) => PICKJ(rank(i)),
    PATH = 3.2 + PX + 5,
    speed = (i) => PATH / (pickAt(i) - DROP(i) - 0.4),
    SEEN = (i) => DROP(i) + 0.4 + (3.2 + VX + 5) / speed(i),
    PICK = new V3(PX, 1.38, -1.5),
    BIN = new V3(-4.5, 0.7, -5.1)
  const workX = (s) =>
    STACK + seg(s, 13.6, 14.8) * 6.5 + seg(s, 16.7, 17.4) * 5.3
  // One place for each parcel at any second.
  function parcel(i, s, out) {
    const load = LOAD(i),
      drop = DROP(i),
      pk = pickAt(i)
    if (i < 6 && s < load) return 0
    if (i < 6 && s < load + 0.6) {
      const k = (s - load) / 0.6
      out.set(SRC[i % 3], 1.38, lerp(-3.3, 1.2, k))
      return back(k * 2.4)
    }
    if (s < drop) {
      on(A, ...idT(i, s), P1)
      if (i < 6 && s < load + 1.05 + FAR(i)) {
        P0.set(SRC[i % 3], 1.38, 1.2)
        hop(P0, P1, (s - load - 0.6) / (0.45 + FAR(i)), 1.5, out)
      } else out.copy(P1)
      return 1
    }
    if (s < drop + 0.4) {
      on(A, ...idT(i, s), P0)
      P1.set(-5, 1.38, 1.7)
      hop(P0, P1, (s - drop) / 0.4, 1.2, out)
      return 1
    }
    if (i === BAD && s >= SEEN(i)) {
      const k = s - SEEN(i)
      P0.set(VX, 1.38, -1.5)
      hop(P0, w.copy(BIN).setY(2.3), k / 0.5, 1.3, out)
      if (k > 0.5) out.y = lerp(2.3, 0.7, lin(k, 0.5, 0.68) ** 2)
      return k < 0.68 ? 1 : 1 - seg(k, 0.75, 1)
    }
    if (s < pk) {
      const d = (s - drop - 0.4) * speed(i)
      d < 3.2 ? out.set(-5, 1.38, 1.7 - d) : out.set(-5 + (d - 3.2), 1.38, -1.5)
      return 1
    }
    const j = rank(i)
    P1.copy(slotW(j, STACK))
    if (s < pk + 0.44) {
      hop(PICK, P1, (s - pk) / 0.44, 1.5, out)
      return 1
    }
    out.copy(slotW(j, workX(s)))
    return i < 6 ? (s < 14.7 ? 1 : 0) : 1 - lin(out.x, 5.7, 6.3)
  }
  // The work: rough crates go into the evaluator, a body comes out, the improver makes it shine
  const round = (W, H, R) => {
      const q = new THREE.Shape(),
        x = -W / 2,
        y = -H / 2
      q.moveTo(x + R, y)
      q.lineTo(x + W - R, y)
      q.quadraticCurveTo(x + W, y, x + W, y + R)
      q.lineTo(x + W, y + H - R)
      q.quadraticCurveTo(x + W, y + H, x + W - R, y + H)
      q.lineTo(x + R, y + H)
      q.quadraticCurveTo(x, y + H, x, y + H - R)
      q.lineTo(x, y + R)
      q.quadraticCurveTo(x, y, x + R, y)
      return q
    },
    plate = (W, H, R, D, m, b = 0.06) => {
      const e = new THREE.ExtrudeGeometry(round(W - 2 * b, H - 2 * b, R), {
        depth: D - 2 * b,
        bevelSize: b,
        bevelThickness: b,
        bevelSegments: 4,
        curveSegments: 12,
      })
      e.translate(0, 0, -D / 2 + b)
      return shade(new THREE.Mesh(e, m))
    }
  const bodyM = new THREE.MeshPhysicalMaterial({
      roughness: 0.95,
      clearcoat: 0.01,
      clearcoatRoughness: 0.12,
      clippingPlanes: keep,
    }),
    glassM = new THREE.MeshPhysicalMaterial({
      color: '#fff6ea',
      roughness: 0.6,
      clippingPlanes: keep,
    }),
    body = new THREE.Group()
  body.add(plate(1.92, 2.86, 0.28, 0.6, bodyM))
  const pane = plate(1.6, 2.5, 0.18, 0.08, glassM, 0.02)
  pane.position.z = 0.31
  body.add(pane)
  g.add(body)
  const raw = new THREE.Color('#dcc6b6'),
    fin = new THREE.Color(C.rose)
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 3.5),
    new THREE.MeshBasicMaterial({
      color: '#ff9a72',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    }),
  )
  beam.rotation.y = Math.PI / 2
  beam.position.set(6.4, 2.75, -1.5)
  g.add(beam)
  // The plan: a wire outline of the finished block, drawn before anything is stacked
  const pl = []
  for (const y of [-1.43, -0.48, 0.48, 1.43])
    for (const z of [-0.5, 0.5]) pl.push(-0.98, y, z, 0.98, y, z)
  for (const x of [-0.98, 0, 0.98])
    for (const z of [-0.5, 0.5]) pl.push(x, -1.43, z, x, 1.43, z)
  for (const x of [-0.98, 0.98])
    for (const y of [-1.43, -0.48, 0.48, 1.43]) pl.push(x, y, -0.5, x, y, 0.5)
  const pg = new THREE.BufferGeometry()
  pg.setAttribute('position', new THREE.Float32BufferAttribute(pl, 3))
  const blue = new THREE.LineSegments(
    pg,
    new THREE.LineBasicMaterial({
      color: '#b5472f',
      transparent: true,
      toneMapped: false,
    }),
  )
  blue.position.set(STACK, 2.35, -1.5)
  g.add(blue)
  // The evaluator's scoreboard sits on its gate
  const board = screen(640, 300, (x, n) => {
      x.fillStyle = '#fff6ea'
      x.fillRect(0, 0, 640, 300)
      x.textBaseline = 'middle'
      x.fillStyle = C.mauve
      x.font = `700 46px ${FONT}`
      x.textAlign = 'left'
      x.fillText('Score', 40, 62)
      const go = n >= 90
      if (n) {
        x.textAlign = 'right'
        x.fillStyle = go ? '#66793f' : '#b5472f'
        x.fillText(go ? 'pass' : 'needs work', 600, 62)
      }
      x.textAlign = 'left'
      x.fillStyle = n ? (go ? '#66793f' : '#b5472f') : '#dcc0b2'
      x.font = `700 132px ${MONO}`
      x.fillText(n ? n + '%' : '--', 34, 164)
      x.fillStyle = '#f0dacb'
      x.beginPath()
      x.roundRect(40, 244, 560, 26, 13)
      x.fill()
      if (n) {
        x.fillStyle = go ? '#94a86b' : '#e08a68'
        x.beginPath()
        x.roundRect(40, 244, 5.6 * n, 26, 13)
        x.fill()
      }
      x.fillStyle = C.plum
      x.fillRect(40 + 5.6 * 90, 234, 6, 46)
    }),
    bk = new Kit()
  bk.box(4, 2, 0.34, 'plum', 6.4, 5.1, -1.3, 0.14)
  g.add(bk.done())
  const bm = new THREE.Mesh(
    new THREE.PlaneGeometry(3.7, 1.73),
    new THREE.MeshBasicMaterial({ map: board, toneMapped: false }),
  )
  bm.position.set(6.4, 6.1, -1.12)
  g.add(bm)
  let score = -1
  // Ticks and a cross that pop over crates as the validator checks them
  const mark = (good) => {
      const t = screen(128, 128, (x) => {
        x.fillStyle = good ? '#7f9457' : '#b5472f'
        x.beginPath()
        x.arc(64, 64, 60, 0, 7)
        x.fill()
        x.strokeStyle = '#fff'
        x.lineWidth = 15
        x.lineCap = x.lineJoin = 'round'
        x.beginPath()
        if (good) {
          x.moveTo(38, 66)
          x.lineTo(57, 85)
          x.lineTo(91, 46)
        } else {
          x.moveTo(44, 44)
          x.lineTo(84, 84)
          x.moveTo(84, 44)
          x.lineTo(44, 84)
        }
        x.stroke()
      })
      t.redraw()
      return new THREE.SpriteMaterial({
        map: t,
        toneMapped: false,
        depthTest: false,
      })
    },
    mg = mark(true),
    mb = mark(false),
    marks = KIND.map((_, i) => {
      const m = new THREE.Sprite(i === BAD ? mb : mg)
      m.renderOrder = 5
      g.add(m)
      return m
    })
  const arms = [
    robot(1.3, -5, 'peach', 'grip'),
    robot(1.3, 2.1, 'butter', 'grip'),
    robot(9.5, -5.2, 'mint', 'disc'),
    robot(9.5, 2.2, 'rose', 'disc'),
    robot(VX, -5.2, 'lilac', 'grip'),
  ]
  g.add(...arms)
  arms.forEach((a) => (a.userData.p = new V3()))
  // Whole turns per loop, so idle arms end the film exactly where they started.
  const W0 = TAU / LOOP,
    above = new V3(PX, 1.88, -1.5),
    I0 = new V3()
  function planner(n, s, out) {
    const m = n ? [1, 3, 5] : [0, 2, 4],
      id = (j) => (j < 5 ? j : 6),
      first = PICKJ(m[0]),
      last = PICKJ(m[2])
    let hold = 0
    if (s <= first) out.copy(above)
    else
      for (const j of m) {
        const p = PICKJ(j)
        if (s < p) break
        if (s < p + 0.44) {
          parcel(id(j), s, out)
          out.y += 0.5
          hold = 1
          break
        }
        parcel(id(j), p + 0.439, out)
        out.y += 0.5
        if (j !== m[2]) {
          const k = ease((s - p - 0.44) / 0.36),
            y = out.y
          out.lerp(above, k)
          out.y = lerp(y, above.y, k) + Math.sin(Math.PI * k) * 0.6
        }
      }
    const f =
      seg(s, first - 0.9, first - 0.1) * (1 - seg(s, last + 0.5, last + 1.6))
    I0.set(
      1.3 + Math.sin(s * W0 * 5 + n * 2) * 0.6,
      4.4 + Math.sin(s * W0 * 7 + n) * 0.25,
      n ? 0 : -3,
    )
    out.lerpVectors(I0, w1.copy(out), f)
    return hold
  }
  function validator(s, out) {
    const t0 = SEEN(BAD)
    let dip = 0
    for (let i = 0; i < BAD; i++)
      dip = Math.max(dip, Math.exp(-(((s - SEEN(i)) / 0.085) ** 2)))
    out.set(VX, lerp(2.75, 1.95, dip), -1.5)
    let hold = 0
    if (s > t0 - 0.16) {
      if (s < t0)
        out.y = Math.min(out.y, lerp(2.75, 1.88, seg(s, t0 - 0.16, t0)))
      else if (s < t0 + 0.5) {
        parcel(BAD, s, out)
        out.y += 0.5
        hold = 1
      } else out.copy(BIN).setY(2.8)
    }
    const f = seg(s, 9, 9.8) * (1 - seg(s, t0 + 0.6, t0 + 1.5))
    I0.set(
      VX + Math.sin(s * W0 * 5 + 1) * 0.5,
      4.3 + Math.sin(s * W0 * 8) * 0.25,
      -3,
    )
    out.lerpVectors(I0, w1.copy(out), f)
    return hold
  }
  // Little ideas around the studio
  const ideas = Array.from({ length: 6 }, (_, i) => {
    let o
    if (i % 3 === 0) o = bulb(0.75)
    else if (i % 3 === 1)
      o = shade(
        new THREE.Mesh(
          new THREE.BoxGeometry(0.8, 0.06, 0.8),
          mat(['mint', 'cream'][(i / 3) | 0]),
        ),
      )
    else {
      const s = new THREE.Shape()
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5 + Math.PI / 2,
          q = j % 2 ? 0.24 : 0.5
        j
          ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q)
          : s.moveTo(Math.cos(a) * q, Math.sin(a) * q)
      }
      o = shade(
        new THREE.Mesh(
          new THREE.ExtrudeGeometry(s, {
            depth: 0.12,
            bevelSize: 0.05,
            bevelThickness: 0.05,
          }),
          mat(['rose', 'peach'][(i / 3) | 0]),
        ),
      )
    }
    const q = new THREE.Group()
    q.add(o)
    g.add(q)
    return q
  })
  // Sparks, smoke, confetti
  const bits = (geo, n, colors, basic) => {
      const m = new THREE.InstancedMesh(
          geo,
          basic
            ? new THREE.MeshBasicMaterial({
                toneMapped: false,
                side: THREE.DoubleSide,
              })
            : new THREE.MeshStandardMaterial({ roughness: 1 }),
          n,
        ),
        c = new THREE.Color()
      for (let i = 0; i < n; i++)
        m.setColorAt(i, c.set(colors[i % colors.length]))
      m.frustumCulled = false
      g.add(m)
      return m
    },
    sparks = bits(
      new THREE.OctahedronGeometry(0.1),
      40,
      ['#ffd060', '#ff9a72', '#fff'],
      true,
    ),
    smoke = bits(new THREE.SphereGeometry(0.62, 18, 14), 16, [
      '#fff6ea',
      '#fae3d6',
    ]),
    conf = bits(
      new THREE.PlaneGeometry(0.26, 0.16),
      110,
      [C.pink, C.butter, C.mint, C.cream, C.peach, C.rose],
      true,
    ),
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    S = new V3(),
    E = new THREE.Euler()
  const put = (m, i, x, y, z, s, a = 0, b = 0) =>
    m.setMatrixAt(
      i,
      M.compose(
        v.set(x, y, z),
        Q.setFromEuler(E.set(a, b, a * 0.7)),
        S.setScalar(Math.max(0, s)),
      ),
    )
  // Finished products. Each one stands on its own origin.
  const panel = (W, H, D, m, draw, pw, ph) => {
      const o = new THREE.Group(),
        t = screen(pw, ph, draw),
        f = plate(W, H, 0.26, D, mat(m)),
        p = new THREE.Mesh(
          new THREE.PlaneGeometry(W - 0.34, H - 0.34),
          new THREE.MeshBasicMaterial({ map: t, toneMapped: false }),
        )
      f.position.y = p.position.y = H / 2
      p.position.z = D / 2 + 0.012
      o.add(f, p)
      g.add(o)
      t.redraw()
      return o
    },
    rr = (x, c, a, b, W, H, R) => {
      x.fillStyle = c
      x.beginPath()
      x.roundRect(a, b, W, H, R)
      x.fill()
    },
    txt = (x, s, a, b, px, c = C.plum, wt = 800) => {
      x.fillStyle = c
      x.font = `${wt} ${px}px ${FONT}`
      x.fillText(s, a, b)
    }
  const phone = panel(
    1.95,
    3.8,
    0.34,
    'plum',
    (x) => {
      x.fillStyle = '#fff6ea'
      x.fillRect(0, 0, 512, 1094)
      txt(x, 'Today', 44, 124, 64)
      x.fillStyle = C.pink
      x.beginPath()
      x.arc(432, 102, 34, 0, 7)
      x.fill()
      rr(x, C.rose, 44, 176, 424, 300, 44)
      x.lineWidth = 34
      x.lineCap = 'round'
      x.strokeStyle = '#e59a86'
      x.beginPath()
      x.arc(170, 326, 84, 0, 7)
      x.stroke()
      x.strokeStyle = '#ffe2ae'
      x.beginPath()
      x.arc(170, 326, 84, -1.57, 2.9)
      x.stroke()
      rr(x, '#fff6ea', 300, 278, 124, 26, 13)
      rr(x, '#eeb2a2', 300, 326, 96, 20, 10)
      rr(x, '#eeb2a2', 300, 362, 70, 20, 10)
      ;[C.butter, C.mint, C.peach].forEach((c, i) => {
        rr(x, '#fbe6d8', 44, 516 + i * 134, 424, 110, 30)
        rr(x, c, 66, 540 + i * 134, 62, 62, 18)
        rr(x, C.mauve, 154, 548 + i * 134, [190, 150, 220][i], 18, 9)
        rr(x, '#deb9a6', 154, 580 + i * 134, [130, 200, 110][i], 14, 7)
      })
      rr(x, C.plum, 44, 950, 424, 98, 49)
      for (let i = 0; i < 4; i++) {
        x.fillStyle = i ? '#94614f' : '#ffe2ae'
        x.beginPath()
        x.arc(110 + i * 98, 999, 20, 0, 7)
        x.fill()
      }
    },
    512,
    1094,
  )
  const shop = panel(
    3.6,
    2.7,
    0.28,
    'rose',
    (x) => {
      x.fillStyle = '#fff6ea'
      x.fillRect(0, 0, 800, 590)
      x.fillStyle = '#f6d7c8'
      x.fillRect(0, 0, 800, 74)
      ;[C.rose, C.butter, C.mint].forEach((c, i) => {
        x.fillStyle = c
        x.beginPath()
        x.arc(44 + i * 42, 37, 14, 0, 7)
        x.fill()
      })
      rr(x, '#fff', 190, 17, 440, 40, 20)
      rr(x, C.plum, 660, 14, 110, 46, 23)
      txt(x, 'Cart', 683, 47, 28, '#fff6ea')
      txt(x, 'Shop', 44, 146, 56)
      ;[C.peach, C.mint, C.butter].forEach((c, i) => {
        const a = 44 + i * 244
        rr(x, '#fbe6d8', a, 184, 224, 366, 26)
        rr(x, c, a + 18, 202, 188, 184, 18)
        x.fillStyle = '#fff6ea'
        if (i === 0) {
          x.beginPath()
          x.moveTo(a + 60, 330)
          x.lineTo(a + 76, 264)
          x.lineTo(a + 148, 264)
          x.lineTo(a + 164, 330)
          x.fill()
          x.lineWidth = 9
          x.strokeStyle = '#fff6ea'
          x.beginPath()
          x.arc(a + 112, 264, 24, 3.14, 0)
          x.stroke()
        } else if (i === 1) {
          x.beginPath()
          x.roundRect(a + 70, 250, 76, 88, 14)
          x.fill()
          x.lineWidth = 11
          x.strokeStyle = '#fff6ea'
          x.beginPath()
          x.arc(a + 150, 290, 22, -1.5, 1.5)
          x.stroke()
        } else {
          x.beginPath()
          x.arc(a + 112, 294, 48, 0, 7)
          x.fill()
        }
        rr(x, C.mauve, a + 18, 408, 130, 18, 9)
        rr(x, C.rose, a + 18, 472, 188, 54, 27)
        txt(x, 'Buy', a + 86, 509, 30, '#fff6ea')
      })
    },
    800,
    590,
  )
  const agents = new THREE.Group(),
    net = new THREE.Group()
  {
    // One lead agent and its three helpers
    const k = new Kit(),
      eyes = (x, y, z, r) => {
        for (const e of [-1, 1]) {
          k.add(
            new THREE.SphereGeometry(r * 0.21, 16, 12),
            'cream',
            x + e * r * 0.36,
            y + r * 0.14,
            z + r * 0.88,
          )
          k.add(
            new THREE.SphereGeometry(r * 0.11, 12, 10),
            'plum',
            x + e * r * 0.36,
            y + r * 0.14,
            z + r * 1.06,
          )
        }
      },
      hub = [0, 2.55, -0.25]
    k.add(new THREE.SphereGeometry(0.8, 36, 26), 'rose', ...hub)
    eyes(...hub, 0.8)
    for (const [p, c] of [
      [[-1.15, 0.52, 0.1], 'butter'],
      [[1.15, 0.52, 0.1], 'mint'],
      [[0, 0.5, 0.95], 'peach'],
    ]) {
      k.add(new THREE.SphereGeometry(0.5, 30, 22), c, ...p)
      eyes(...p, 0.5)
      const d = new V3(...p).sub(new V3(...hub)),
        n = d.length(),
        o = new THREE.CylinderGeometry(0.08, 0.08, n, 12)
      o.applyQuaternion(
        new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()),
      )
      k.add(
        o,
        'plum',
        (p[0] + hub[0]) / 2,
        (p[1] + hub[1]) / 2,
        (p[2] + hub[2]) / 2,
      )
    }
    net.add(k.done())
    agents.add(net)
    g.add(agents)
  }
  const etl = new THREE.Group(),
    flow = []
  {
    const k = new Kit()
    k.box(3.5, 0.3, 1.25, 'cream', 0, 0, 0, 0.1)
    k.box(3.2, 0.08, 0.8, 'belt', 0, 0.28, 0, 0.03)
    for (const [x, c] of [
      [-1.35, 'peach'],
      [1.35, 'mint'],
    ])
      for (let i = 0; i < 3; i++) {
        k.cyl(0.62, 0.52, c, x, 0.3 + i * 0.62, 0, 32)
        k.cyl(0.64, 0.1, 'cream', x, 0.82 + i * 0.62, 0, 32)
      }
    k.box(0.95, 1.5, 1.1, 'rose', 0, 0.3, 0, 0.14)
    k.box(0.7, 0.16, 0.8, 'butter', 0, 1.8, 0, 0.05)
    etl.add(k.done())
    for (let i = 0; i < 4; i++) {
      const m = shade(
        new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.28, 0.28),
          mat(i % 2 ? 'butter' : 'cream'),
        ),
      )
      etl.add(m)
      flow.push(m)
    }
    const s = new THREE.Shape()
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * TAU,
        q = i % 4 < 2 ? 0.36 : 0.28
      i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(q, 0)
    }
    const cog = new THREE.Mesh(
      new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }),
      mat('cream'),
    )
    cog.position.set(0, 1.08, 0.55)
    etl.add(cog)
    etl.userData.cog = cog
    g.add(etl)
  }
  const OUT = [
    [agents, 22.8, 52.6, -5.2, 'AI Agents', 3.4],
    [etl, 23.2, 46.2, -5.6, 'ETL Pipeline', 3.4],
    [shop, 23.6, 51.6, 0, 'E-commerce App', 2.8],
    [phone, 24, 45.6, -0.2, 'iOS App', 4],
  ]
  // Background traffic and drones
  const vans = [
      ['peach', -25.5, 1, 0.1],
      ['cream', -25.5, -1, 0.5],
      ['butter', 21.8, 1, 0.52],
      ['pink', 21.8, -1, 0.8],
    ].map(([c, x, d, o]) => {
      const m = van(c)
      g.add(m)
      return { m, x, d, o }
    }),
    drones = [0, 1].map((i) => {
      const o = new THREE.Group(),
        k = new Kit()
      k.box(0.8, 0.3, 0.8, ['rose', 'butter'][i], 0, 0, 0, 0.1)
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          k.box(
            0.1,
            0.08,
            0.7,
            'plum',
            a * 0.46,
            0.13,
            b * 0.46,
            0,
            a * b * 0.785,
          )
          k.cyl(0.46, 0.03, 'cream', a * 0.72, 0.3, b * 0.72, 20)
        }
      k.box(0.7, 0.5, 0.7, 'cream', 0, -0.52, 0, 0.04)
      o.add(k.done())
      g.add(o)
      return o
    })
  const act = { work: 0, belt: 0, on: [0, 0, 0, 0] },
    tags = [
      { text: '', p: new V3() },
      ...OUT.map((q) => ({ text: '', p: new V3() })),
    ]
  return {
    g,
    act,
    tags,
    arms,
    crates,
    body,
    A,
    B,
    phone,
    orb,
    vans,
    OUT,
    update(s, t) {
      drive(A, runA, s)
      drive(B, runB, s)
      act.work = lin(s, 20.4, 22.8) * 7
      act.belt = Math.min(s, 13.6) * 4.4 + workX(s) - STACK
      for (let i = 0; i < 4; i++) {
        const a = BEATS[2 + i].at,
          b = i < 3 ? BEATS[3 + i].at : 17.6
        act.on[i] = seg(s, a - 0.1, a + 0.2) * (1 - seg(s, b - 0.1, b + 0.2))
      }
      ideas.forEach((o, i) => {
        const a = 0.02 + i * 0.14,
          k = lin(s, a, a + 0.6),
          c = seg(s, 1.25 + i * 0.05, 1.9 + i * 0.05),
          an = i * 1.05 + s * 1.2,
          r = lerp(3.9, 0, c)
        o.position.set(
          -34 + Math.cos(an) * r * ease(k * 1.2) + c,
          lerp(5.8, 9.4 + Math.sin(s * 2 + i) * 0.3, ease(k)) - c * 1.4,
          -3.6 + Math.sin(an) * r * 0.7 * ease(k * 1.2) + c * 3.2,
        )
        o.scale.setScalar(
          Math.max(0.001, 1.55 * back(k * 1.3) * (1 - c * 0.85)),
        )
        o.rotation.set(0.5, 0.5 + s + i, 0)
        o.visible = s < 2.1 && k > 0
      })
      if (s < 2.7) {
        P0.set(-33, 8, -0.4)
        on(A, 0, 1.45, -1.42, P1)
        const k = seg(s, 1.95, 2.7)
        orb.position.lerpVectors(P0, P1, k)
        orb.position.y += Math.sin(k * Math.PI) * 0.4
        orb.scale.setScalar(Math.max(0.001, back(lin(s, 1.6, 2))))
      } else orb.scale.setScalar(Math.max(0.001, parcel(6, s, orb.position)))
      orb.visible = s > 1.6 && s < 15 && orb.scale.x > 0.01
      orb.rotation.y = s
      let loaded = 0,
        valid = 0,
        placed = 0
      crates.forEach((c, i) => {
        const z = parcel(i, s, c.position)
        c.visible = z > 0.01
        c.scale.setScalar(Math.max(0.001, z))
        c.rotation.z =
          i === BAD ? seg(s, SEEN(i) + 0.3, SEEN(i) + 0.7) * 0.5 : 0
        if (s > LOAD(i) + 1.05 + FAR(i)) loaded++
        if (i !== BAD && s > SEEN(i)) valid++
        if (i !== BAD && s > pickAt(i) + 0.44) placed++
        const m = marks[i],
          a = s - SEEN(i),
          h = i === BAD ? 0.85 : 0.75
        m.visible = a > 0 && a < h
        m.position.copy(c.position).y += 1
        m.scale.setScalar(
          Math.max(0.001, 0.82 * back(a / 0.18) * (1 - lin(a, h - 0.12, h))),
        )
      })
      if (s > pickAt(6) + 0.44) placed++
      arms.slice(0, 2).forEach((a, n) => {
        const h = planner(n, s, a.userData.p)
        a.userData.grip(h ? 1 : 0.1)
        a.userData.reach(a.userData.p)
      })
      {
        const a = arms[4],
          h = validator(s, a.userData.p)
        a.userData.grip(h ? 1 : 0.35)
        a.userData.reach(a.userData.p)
      }
      blue.material.opacity = seg(s, 10.2, 10.7) * (1 - seg(s, 13.3, 13.6))
      blue.visible = blue.material.opacity > 0.01
      blue.scale.y = lerp(0.02, 1, seg(s, 10.2, 10.9))
      blue.position.y = 0.92 + 1.43 * blue.scale.y
      // On the line, then on the truck, then into the factory
      const x = workX(s),
        pol = lin(s, 15, 16.5)
      body.visible = s > 13.7 && s < 20.85
      keep[0].constant = s > 14.8 ? 100 : -6.4
      if (s < 17.4) body.position.set(x, 2.36, -1.5)
      else if (s < 18) {
        P0.set(14.8, 2.36, -1.5)
        on(B, 0, 2.3, -1.42, P1)
        hop(P0, P1, (s - 17.4) / 0.6, 1.7, body.position)
      } else if (s < 19.9) on(B, 0, 2.3, -1.42, body.position)
      else {
        P0.set(28.4 - 1.42, 2.36, 4.6)
        P1.set(28.9, 1.7, 1.6)
        if (s < 20.5) hop(P0, P1, (s - 19.9) / 0.6, 1.3, body.position)
        else body.position.set(28.9, 1.7, lerp(1.6, -1.4, lin(s, 20.5, 20.85)))
      }
      bodyM.color.copy(raw).lerp(fin, ease(pol))
      bodyM.roughness = lerp(0.95, 0.16, pol)
      bodyM.clearcoat = lerp(0.01, 1, pol)
      glassM.roughness = lerp(0.8, 0.1, pol)
      beam.material.opacity =
        0.36 *
        seg(s, 13.6, 13.8) *
        (1 - seg(s, 14.5, 14.8)) *
        (0.8 + 0.2 * Math.sin(s * 30))
      const sc =
        s < 13.95 || s > 27
          ? 0
          : Math.round(lerp(72, 96, pol) * lin(s, 13.9, 14.4))
      if (sc !== score) {
        score = sc
        board.redraw(sc)
      }
      arms.slice(2, 4).forEach((a, n) => {
        const f = n ? 1 : -1,
          busy = seg(s, 14.4, 14.95) * (1 - seg(s, 16.45, 16.85)),
          an = s * 4 + n * 2,
          p = a.userData.p
        P0.set(
          9.5 + Math.sin(s * W0 * 4 + n * 3) * 0.7,
          4.8 + Math.sin(s * W0 * 6 + n) * 0.25,
          f > 0 ? 0.4 : -3.4,
        )
        P1.set(
          9.5 + Math.cos(an) * 0.62,
          2.5 + Math.sin(an) * 0.95,
          -1.5 + f * 0.44,
        )
        p.lerpVectors(P0, P1, busy)
        a.userData.reach(p, busy)
        a.userData.spin.rotation.z = s * 26
      })
      for (let i = 0; i < 40; i++) {
        const k = (s * 1.9 + hash(i)) % 1,
          n = i % 2,
          p = arms[2 + n].userData.p,
          a = hash(i, 2) * TAU,
          d = k * (0.7 + hash(i, 3))
        put(
          sparks,
          i,
          p.x + Math.cos(a) * d,
          p.y + Math.sin(a) * d - k * k * 0.6,
          p.z + (n ? 1 : -1) * k * 0.5,
          s > 14.95 && s < 16.5 ? (1 - k) * 1.2 : 0,
          k * 5,
          k * 4,
        )
      }
      sparks.instanceMatrix.needsUpdate = true
      const puff = 0.45 + 0.55 * seg(s, 20.4, 21) * (1 - seg(s, 22.8, 24))
      for (let i = 0; i < 16; i++) {
        const k = (t * 0.3 + (i >> 1) / 8 + (i % 2) * 0.06) % 1
        put(
          smoke,
          i,
          (i % 2 ? 35.2 : 36.9) + k * k * 2.4,
          9.9 + k * 4.6,
          -6.6 - k * 0.8,
          Math.sin(Math.PI * Math.min(1, k * 1.06)) ** 0.7 *
            puff *
            (0.6 + k * 0.7),
        )
      }
      smoke.instanceMatrix.needsUpdate = true
      const gone = 1 - seg(s, 29.2, 29.9)
      OUT.forEach(([o, a, tx, tz, name, h], i) => {
        const r = lin(s, a, a + 0.5),
          end = a + [2.1, 1.7, 1.95, 1.65][i],
          m = seg(s, a + 0.4, end)
        P0.set(lerp(37.4, 41, r), 0.9, -1.5)
        P1.set(tx, 0.56, tz)
        hop(P0, P1, m, 2, o.position)
        const z = lerp(0.62, 1, back(m)) * gone
        o.scale.setScalar(Math.max(0.001, z))
        o.rotation.y = 0.42 * m + Math.sin(s * 1.1 + tx) * 0.08 * m
        o.visible = s > a && z > 0.01
        const q = tags[i + 1]
        q.text = s > end - 0.2 && s < 27.5 ? name : ''
        q.p.set(tx, 0.56 + h + 0.35, tz)
      })
      net.rotation.y = Math.sin(s * 1.3) * 0.35
      flow.forEach((m, i) => {
        const k = (t * 0.42 + i / 4) % 1
        m.position.set(lerp(-0.95, 0.95, k), 0.5, 0.3)
        m.material = mat(k > 0.5 ? 'butter' : 'cream')
        m.scale.setScalar(Math.min(1, Math.min(k, 1 - k) * 9))
      })
      etl.userData.cog.rotation.z = t * 1.8
      const c = s - 25
      for (let i = 0; i < 110; i++) {
        const a = hash(i) * TAU,
          sp = 1.4 + hash(i, 2) * 3.4,
          vy = 6 + hash(i, 3) * 5,
          y = 4.4 + vy * c - 4.6 * c * c * (0.75 + hash(i, 4) * 0.5)
        put(
          conf,
          i,
          49 + Math.cos(a) * sp * c,
          Math.max(0.12, y),
          -2.6 + Math.sin(a) * sp * c * 0.8,
          c > 0 && c < 3.6 ? Math.min(1, (3.6 - c) * 1.5) : 0,
          y > 0.12 ? c * (3 + hash(i, 5) * 7) : 1.57,
          c * 4 + i,
        )
      }
      conf.instanceMatrix.needsUpdate = true
      for (const { m, x: X, d, o } of vans) {
        const k = ((s * 2) / LOOP + o) % 1
        m.position.set(X - d * 1.2, 0.06, d * lerp(-78, 90, k))
        m.rotation.y = d > 0 ? 0 : Math.PI
      }
      drones.forEach((o, i) => {
        const k = (t / 7 + i * 0.5) % 1,
          inb = k < 0.5,
          e = ease((k % 0.5) * 2.3 - 0.1)
        P0.set(-9.2, 1.1, -4.8)
        P1.set(-2 + i * 8, 13, -30 - i * 6)
        o.position.lerpVectors(inb ? P1 : P0, inb ? P0 : P1, e)
        o.position.y += Math.sin(e * Math.PI) * 3 + Math.sin(t * 3 + i) * 0.08
        o.rotation.set(0, 0.4 + i, 0)
      })
      // The caption that rides with the work
      const T = tags[0]
      T.text = ''
      if (s < 1.7) {
        T.text = 'raw ideas'
        T.p.set(-34, 11.4, -3.6)
      } else if (s < 4.5) {
        T.text = 'idea v0.0'
        T.p.copy(orb.position).y += 1.1
      } else if (s < 7.7) {
        T.text = `${loaded} of 6 sources loaded`
        T.p.set(-17.5, 5.6, -5.2)
      } else if (s < 9.4) {
        T.text = '6 of 6 sources loaded'
        T.p.copy(orb.position).y += 1.1
      } else if (s < 11.3 || (s > SEEN(BAD) + 0.1 && s < SEEN(BAD) + 0.9)) {
        T.text =
          s > SEEN(BAD)
            ? '5 valid, 1 thrown out'
            : valid
              ? `${valid} valid`
              : 'checking the data'
        T.p.set(VX - 0.6, 6, -5.2)
      } else if (s < 13.6) {
        T.text = `draft: ${placed} of 6 parts`
        T.p.set(STACK - 1.2, 6.2, -1.5)
      } else if (s > 14.9 && s < 16.8) {
        T.text = pol < 1 ? 'improving' : 'approved'
        T.p.set(x, 4.9, -1.5)
      } else if (s > 17.4 && s < 20.4) {
        T.text = 'release v0.9'
        T.p.copy(body.position).y += 2.1
      } else if (s > 20.6 && s < 22.8) {
        T.text = 'build, test, deploy'
        T.p.set(32.4, 9, -2)
      }
    },
  }
}
