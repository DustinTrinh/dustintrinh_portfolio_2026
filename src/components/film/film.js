import { FONT, MONO, town } from './set.js'
import { THREE, C } from './kit.js'
import { LOOP, STEPS, BEATS, END, clamp, lerp, ease } from './plan.js'
import { cast } from './cast.js'

/** Draws the film inside `hero` until `signal` aborts. */
export async function mountFilm(hero, signal) {
  const $ = (s) => hero.querySelector(s),
    stage = $('#stage'),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    tall = matchMedia('(max-width: 759px), (max-aspect-ratio: 17/20)')
  await Promise.race([
    Promise.all([
      document.fonts.load(`800 60px ${FONT}`),
      document.fonts.load(`600 60px ${MONO}`),
    ]),
    new Promise((r) => setTimeout(r, 1800)),
  ])
  if (signal.aborted) return
  const r = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    }),
    scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(20, 1, 20, 700)
  r.shadowMap.enabled = true
  r.shadowMap.type = THREE.PCFSoftShadowMap
  r.localClippingEnabled = true
  stage.prepend(r.domElement)
  signal.addEventListener('abort', () => {
    r.setAnimationLoop(null)
    sized.disconnect()
    shown.disconnect()
    r.domElement.remove()
    tagEls.forEach((e) => e.remove())
    r.dispose()
  })
  scene.background = new THREE.Color(C.ground)
  scene.fog = new THREE.Fog(C.ground, 100, 200)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900),
    new THREE.ShadowMaterial({ color: '#6b3322', opacity: 0.2 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.01
  floor.receiveShadow = true
  scene.add(floor)
  scene.add(new THREE.HemisphereLight('#fffaf5', '#efc9b2', 2.05))
  const key = new THREE.DirectionalLight('#fff3e2', 1.75)
  key.castShadow = true
  key.shadow.mapSize.set(4096, 4096)
  key.shadow.radius = 4
  key.shadow.normalBias = 0.07
  scene.add(key, key.target)
  const T = town(),
    A = cast()
  scene.add(T.g, A.g)
  // Camera: [second, x, y, z, height of the view]
  const SHOTS = [
    [0, -34, 3.7, -1, 21.8],
    [1.7, -34, 3.5, -1, 21.4],
    [3.1, -32, 2.5, 0, 20],
    [4.8, -15.5, 1.8, -0.5, 20],
    [7.3, -14.2, 1.8, 0, 19],
    [9.2, -0.8, 2.9, -1, 20.5],
    [11, 0.6, 3.1, -1, 20],
    [13.4, 3, 3.3, -1, 19.5],
    [14.9, 7.6, 3.4, -1, 19],
    [16.7, 9.4, 3, -0.8, 19.5],
    [19.8, 31.5, 3.2, -1, 22],
    [22.4, 34, 3.2, -1, 20.5],
    [24.4, 48, 2.4, -2.2, 19.5],
    [27.2, 48.4, 2.4, -2.2, 19],
    [28.6, 14, 0, 0, 'wide'],
    [29.1, 13.5, 0, 0, 'wide'],
    [LOOP, -34, 3.7, -1, 21.8],
  ]
  let W = 1,
    H = 1,
    s = still ? 26.6 : 0,
    t = s + 100,
    seen = true,
    last = performance.now()
  const v = new THREE.Vector3(),
    YAW = 0.56,
    P = 0.6
  const size = (q) => {
    const a = W / H
    if (q === 'wide') return tall.matches ? 84 / a : Math.max(68, 136 / a)
    return tall.matches
      ? (q * 1.12) / Math.min(a, 1.4)
      : Math.max(q, (q * 1.5) / a)
  }
  // Bottom bar: five steps, the third one split into the four agents.
  const rail = $('#steps')
  const li = [...rail.children],
    bars = [...rail.querySelectorAll('b')],
    parts = [...rail.querySelectorAll('em')]
  let cur = -1
  const tagEls = A.tags.map((_, i) => {
    const e = document.createElement('div')
    e.className = i ? 'tag off name' : 'tag off'
    e.append(document.createElement('span'))
    $('#tags').append(e)
    return e
  })
  function view() {
    let i = 0
    while (i < SHOTS.length - 2 && s >= SHOTS[i + 1][0]) i++
    const a = SHOTS[i],
      b = SHOTS[i + 1],
      k = ease((s - a[0]) / (b[0] - a[0])),
      z = Math.exp(lerp(Math.log(size(a[4])), Math.log(size(b[4])), k))
    return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k), z]
  }
  function draw() {
    T.tick(s, t, A.act)
    A.update(s, t)
    const [x, y, z, sz] = view(),
      D = sz / (2 * Math.tan(Math.PI / 18))
    cam.position.set(
      x + Math.sin(YAW) * Math.cos(P) * D,
      y + Math.sin(P) * D,
      z + Math.cos(YAW) * Math.cos(P) * D,
    )
    cam.near = Math.max(5, D - 110)
    cam.far = D + 260
    cam.lookAt(x, y, z)
    tall.matches
      ? cam.clearViewOffset()
      : cam.setViewOffset(W, H, -0.17 * W, 0.03 * H, W, H)
    cam.updateMatrixWorld()
    scene.fog.near = D + sz * 0.5 + 12
    scene.fog.far = D + sz * 1.7 + 50
    const R = clamp(sz * 1.25 * Math.max(1, (W / H) * 0.8), 24, 95),
      g = R / 256,
      X = Math.round((x + 2) / g) * g,
      Z = Math.round(z / g) * g
    key.target.position.set(X, 0, Z)
    key.position.set(X - 38, 66, Z + 42)
    Object.assign(key.shadow.camera, {
      left: -R,
      right: R,
      top: R,
      bottom: -R,
      near: 5,
      far: 200,
    })
    key.shadow.camera.updateProjectionMatrix()
    let n = 0
    while (n < BEATS.length - 1 && s >= BEATS[n + 1].at) n++
    if (n !== cur) {
      cur = n
      const q = BEATS[n],
        st = STEPS[q.step]
      $('#now').textContent = st.name
      $('#sub').textContent = st.parts ? st.parts[q.part] : ''
      $('#code').textContent = q.code
      li.forEach((e, i) => e.classList.toggle('on', i === q.step))
      parts.forEach((e, i) => e.classList.toggle('on', i === q.part))
    }
    bars.forEach((e, i) => {
      e.style.transform = `scaleX(${clamp((s - BEATS[i].at) / ((BEATS[i + 1]?.at ?? END) - BEATS[i].at))})`
    })
    A.tags.forEach((q, i) => {
      const tag = tagEls[i]
      v.copy(q.p).project(cam)
      const px = ((v.x + 1) / 2) * W,
        py = ((1 - v.y) / 2) * H,
        half = q.text.length * 4.3 + 22,
        ok =
          q.text &&
          (tall.matches
            ? px > half && px < W - half && py > 44 && py < H
            : px > W * 0.36 + half * 0.5 &&
              px < W - half &&
              py > 96 &&
              py < H - 160)
      tag.classList.toggle('off', !ok)
      if (ok) {
        if (tag.firstChild.textContent !== q.text)
          tag.firstChild.textContent = q.text
        tag.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`
      }
    })
    r.render(scene, cam)
  }
  function fit() {
    W = stage.clientWidth
    H = stage.clientHeight
    const sharpest = tall.matches ? 3 : 2
    r.setPixelRatio(
      Math.min(devicePixelRatio, sharpest, Math.sqrt(5e6 / (W * H))),
    )
    r.setSize(W, H)
    cam.aspect = W / H
    draw()
  }
  fit()
  if (!still) {
    for (const q of [1.8, 6.5, 11, 12.4, 14.2, 15.6, 21.5, 25.8, 28.6]) {
      s = q
      draw()
    }
    s = 0
    draw()
  } // draw each scene once up front, so nothing has to load mid-film
  const sized = new ResizeObserver(fit),
    shown = new IntersectionObserver((e) => {
      seen = e[0].isIntersecting
    })
  sized.observe(stage)
  shown.observe(hero)
  hero.classList.add('playing')
  const F = (hero.film = {
    manual: false,
    at(q) {
      s = q
      t = 100 + q
      draw()
    },
    get s() {
      return s
    },
    r,
    A,
  })
  if (!still)
    r.setAnimationLoop((n) => {
      const dt = Math.min(0.05, Math.max(0, (n - last) / 1000))
      last = n
      if (!seen || F.manual) return
      t += dt
      s = (s + dt) % LOOP
      draw()
    })
}
