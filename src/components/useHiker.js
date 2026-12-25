import { useEffect, useRef } from 'react'

import { PHONE, ridgeAt, WIDE } from '@/components/trail'

// The picture is a sheet of 4 by 4 frames: 12 of walking, one standing still, then three of
// raising a pole.
const STAND = 12
const CHEER = 15
// Halfway through a step: how the hiker waits at the job of today, with more to climb.
const STRIDE = 3

/** Walks the hiker along the ridge to the year that is open, both up and back down. */
export function useHiker(open) {
  const scene = useRef(null)
  const hiker = useRef(null)
  const walk = useRef(null)

  useEffect(() => {
    const el = hiker.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const big = matchMedia('(min-width: 48rem)')
    const now = { x: 0, speed: 0, step: 0, face: 1, cheer: 0, arrived: false }
    let frame = 0
    let last = 0

    const trail = () => (big.matches ? WIDE : PHONE)
    // How tall the hiker is on each picture. Strides and speed follow it.
    const size = () => (big.matches ? 84 : 38)
    const today = () =>
      'current' in scene.current.querySelector('.mark[data-open]').dataset
    // Just short of the top, next to the string. The job of today has no top yet: past its year,
    // the climb goes on.
    const goal = () => {
      if (today()) return trail().now
      const marks = [...scene.current.querySelectorAll('.mark')]
      const at = marks.findIndex((mark) => 'open' in mark.dataset)
      return trail().peaks[at] - size() * 0.72
    }

    function draw(cell) {
      scene.current.style.setProperty('--at', now.x)
      scene.current.style.setProperty('--down', ridgeAt(trail(), now.x))
      el.style.scale = `${now.face} 1`
      el.style.backgroundPosition = `${(cell % 4) * (100 / 3)}% ${Math.floor(cell / 4) * (100 / 3)}%`
    }
    function tick(time) {
      const dt = Math.min(0.04, (time - last) / 1000)
      last = time
      const left = goal() - now.x
      const there = Math.abs(left) < 0.4
      const way = there || left > 0 ? 1 : -1
      let cell = STAND
      if (now.face !== way) {
        now.speed = 0
        now.face = Math.max(-1, Math.min(1, now.face + way * 9 * dt))
      } else if (!there) {
        const tall = size()
        now.cheer = 0
        now.speed = Math.min(
          tall * 6.5,
          now.speed + tall * 14 * dt,
          Math.sqrt(tall * 16 * Math.abs(left)) + tall * 0.2,
        )
        const moved = Math.min(Math.abs(left), now.speed * dt)
        now.x += way * moved
        now.step += (moved / tall) * 10
        cell = Math.floor(now.step) % 12
      } else if (today()) {
        now.speed = 0
        now.cheer = 2
        cell = STRIDE
      } else {
        // At the top a pole goes up for a moment.
        now.speed = 0
        now.cheer += dt
        const up = now.cheer / 0.09
        const down = (now.cheer - 1) / 0.09
        cell = Math.max(
          STAND,
          Math.round(Math.min(CHEER, STAND + up) - Math.max(0, down)),
        )
      }
      draw(cell)
      const done = there && now.face === 1 && now.cheer > 1.4
      frame = done ? 0 : requestAnimationFrame(tick)
    }
    function stand() {
      cancelAnimationFrame(frame)
      frame = 0
      Object.assign(now, { x: goal(), speed: 0, face: 1 })
      draw(today() ? STRIDE : STAND)
    }
    walk.current = () => {
      if (!now.arrived) return
      if (still.matches) return stand()
      now.cheer = 0
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // The first time the mountain is on screen, the hiker sets off from the left.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        now.arrived = true
        now.x = trail().ridge[0][0] / (big.matches ? 6 : 1)
        el.style.opacity = 1
        walk.current()
      },
      { rootMargin: '0px 0px -30% 0px' },
    )
    seen.observe(scene.current)
    const changed = () => now.arrived && stand()
    big.addEventListener('change', changed)
    return () => {
      seen.disconnect()
      big.removeEventListener('change', changed)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => walk.current?.(), [open])

  return { scene, hiker }
}
