import { useEffect, useRef } from 'react'

// The picture is a sheet of 6 by 6 frames: 30 steps of a full turn on the spot,
// then three more of the wheels rolling to the right, and three to the left.
const STEP = 12
const ROLL = { 0: [0, 30, 31, 32], 180: [15, 33, 34, 35] }
const TOP_SPEED = 1000

/** Drives the truck to the year that is open. It can only drive forwards, so to go
    back in time it turns around, drives, and turns around again. */
export function useTruck(open) {
  const line = useRef(null)
  const truck = useRef(null)
  const drive = useRef(null)

  useEffect(() => {
    const el = truck.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const now = { x: 0, goal: 0, angle: 0, speed: 0, roll: 0, arrived: false }
    let frame = 0
    let last = 0

    function parking() {
      const year = line.current.querySelector('[aria-expanded="true"] .year')
      const start = line.current.getBoundingClientRect().left
      return year.getBoundingClientRect().right - start + 10
    }
    function draw() {
      const heading = now.angle % 360
      const rolling = now.speed && ROLL[heading]
      const cell = rolling
        ? rolling[Math.floor(now.roll) % 4]
        : Math.round(heading / STEP) % 30
      el.style.translate = `${now.x}px`
      el.style.backgroundPosition = `${(cell % 6) * 20}% ${Math.floor(cell / 6) * 20}%`
    }
    function tick(time) {
      const dt = Math.min(0.04, (time - last) / 1000)
      last = time
      const left = now.goal - now.x
      const there = Math.abs(left) < 0.5
      const heading = there || left > 0 ? 0 : 180
      if (there) now.x = now.goal
      if (now.angle !== heading) {
        // Always turns the same way, slowly at first and at the end.
        const end = heading || 360
        const part = (now.angle % 180) / 180
        now.speed = 0
        now.angle += (230 + 330 * Math.sin(Math.PI * part)) * dt
        if (now.angle >= end) now.angle = heading
      } else if (there) {
        now.speed = 0
      } else {
        now.speed = Math.min(
          TOP_SPEED,
          now.speed + 2600 * dt,
          Math.sqrt(2 * 1900 * Math.abs(left)) + 20,
        )
        now.x += Math.sign(left) * Math.min(Math.abs(left), now.speed * dt)
        now.roll += 22 * dt
      }
      draw()
      const done = now.x === now.goal && !now.angle && !now.speed
      frame = done ? 0 : requestAnimationFrame(tick)
    }
    function park() {
      cancelAnimationFrame(frame)
      Object.assign(now, { x: parking(), angle: 0, speed: 0 })
      now.goal = now.x
      frame = 0
      draw()
    }
    drive.current = () => {
      if (!now.arrived) return
      if (still.matches || !el.offsetWidth) return park()
      now.goal = parking()
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // The first time the line is on screen, the truck drives in from the left edge.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        now.arrived = true
        now.x = -line.current.getBoundingClientRect().left - el.offsetWidth
        draw()
        el.style.opacity = 1
        drive.current()
      },
      { rootMargin: '0px 0px -35% 0px' },
    )
    seen.observe(line.current)
    const resized = new ResizeObserver(() => now.arrived && !frame && park())
    resized.observe(line.current)
    return () => {
      seen.disconnect()
      resized.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => drive.current?.(), [open])

  return { line, truck }
}
