import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const WIDE = '(min-width: 64rem)'
const PINNED = '(min-width: 64rem) and (min-height: 45rem)'
const STILL = '(prefers-reduced-motion: reduce)'
// `backwards` holds the first position until it starts, or everything would flash open.
const FOLD = {
  duration: 550,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  fill: 'backwards',
}

// It plays once per visit, not every time someone comes back to the homepage.
let played = false

/** Opens the jobs one by one, oldest first, the first time someone scrolls through them.
    On a wide screen the timeline is held in place meanwhile. On a phone each job folds
    away as the next one unfolds, and `gap` grows above to keep the page from jumping. */
export function useTour(ids) {
  const last = ids.at(-1)
  const [open, setOpen] = useState(() => (played ? last : ids[0]))
  const [touring, setTouring] = useState(() => !played)
  const run = useRef(null)
  const gap = useRef(null)
  const now = useRef({ open, touring, folding: [], extra: 0 })

  const jobOf = (id) => run.current.querySelector(`#job-${id}`)
  const stopOf = (id) =>
    run.current.querySelector(`[aria-controls="job-${id}"]`)

  /** Changes the layout without moving what the reader is looking at. */
  const steady = useCallback((change) => {
    const section = run.current.closest('section')
    const box = section.getBoundingClientRect()
    const seen = () =>
      box.bottom < innerHeight / 2
        ? section.getBoundingClientRect().bottom
        : run.current.querySelector('.timeline').getBoundingClientRect().top
    const before = seen()
    change()
    const moved = box.top < 0 ? seen() - before : 0
    if (Math.abs(moved) > 0.5) scrollBy({ top: moved, behavior: 'instant' })
  }, [])

  const settle = useCallback(() => {
    now.current.folding.forEach((fold) => fold.finish())
    now.current.folding = []
    now.current.tidy?.()
  }, [])

  const show = useCallback(
    (id) => {
      const from = now.current.open
      if (id === from) return
      const place = () => stopOf(id).getBoundingClientRect().top
      const before = place()
      settle()
      // Tapped while another job was still unfolding: keep this one under the finger.
      if (Math.abs(place() - before) > 0.5)
        scrollBy({ top: place() - before, behavior: 'instant' })
      now.current.open = id
      if (matchMedia(WIDE).matches) return flushSync(() => setOpen(id))

      const closing = jobOf(from)
      const opening = jobOf(id)
      if (matchMedia(STILL).matches) {
        const top = stopOf(id).getBoundingClientRect().top
        flushSync(() => setOpen(id))
        const moved = stopOf(id).getBoundingClientRect().top - top
        return scrollBy({ top: moved, behavior: 'instant' })
      }

      const height = closing.offsetHeight
      closing.dataset.closing = ''
      flushSync(() => setOpen(id))
      const shut = { height: 0, paddingBlock: 0, overflow: 'clip' }
      const folds = [
        closing.animate([{ height: `${height}px`, overflow: 'clip' }, shut], {
          ...FOLD,
          fill: 'both',
        }),
        opening.animate(
          [shut, { height: `${opening.offsetHeight}px`, overflow: 'clip' }],
          FOLD,
        ),
      ]
      // Something closing further up would pull the page along with it.
      if (ids.indexOf(from) < ids.indexOf(id)) {
        const { extra } = now.current
        now.current.extra = extra + height
        gap.current.style.height = `${extra + height}px`
        folds.push(
          gap.current.animate(
            [{ height: `${extra}px` }, { height: `${extra + height}px` }],
            FOLD,
          ),
        )
      }
      // It stays shut until it is hidden.
      now.current.tidy = () => {
        now.current.tidy = null
        delete closing.dataset.closing
        folds[0].cancel()
      }
      folds[0].onfinish = now.current.tidy
      now.current.folding = folds
    },
    [ids, settle],
  )

  const finish = useCallback(() => {
    played = true
    now.current.touring = false
  }, [])

  useEffect(() => {
    const state = now.current
    let idle = 0
    let touching = false
    let jumping = false

    const busy = () =>
      state.folding.some((fold) => fold.playState === 'running')

    function step() {
      if (!state.touring || jumping || matchMedia(STILL).matches) return
      const at = ids.indexOf(state.open)
      let to = at
      if (matchMedia(PINNED).matches) {
        const line = run.current.querySelector('.timeline')
        const held =
          parseFloat(getComputedStyle(line).top) -
          run.current.getBoundingClientRect().top
        const length = run.current.offsetHeight - line.offsetHeight
        to = Math.floor((held / length) * (ids.length - 0.4))
      } else if (at < ids.length - 1) {
        const top = (i) => stopOf(ids[i]).getBoundingClientRect().top
        const section = run.current.closest('section').getBoundingClientRect()
        // One at a time, and nothing moves once they have reached the next section.
        if (busy() || section.bottom < innerHeight / 2) return
        if (top(at + 1) < innerHeight * 0.45) to = at + 1
        while (
          to > at &&
          to < ids.length - 1 &&
          top(to + 1) < innerHeight * 0.3
        )
          to++
      }
      to = Math.min(ids.length - 1, Math.max(at, to))
      if (to !== at) show(ids[to])
      if (to === ids.length - 1) finish()
    }

    /** Once the page is still, tidy up whatever the tour needed. */
    function rest() {
      if (touching) return
      jumping = false
      const section = run.current.closest('section').getBoundingClientRect()
      if (state.touring) {
        if (section.bottom < innerHeight / 2 || matchMedia(STILL).matches) {
          // Skipped past it, by a link or by reloading further down.
          finish()
          settle()
          steady(() =>
            flushSync(() => {
              state.open = last
              setOpen(last)
            }),
          )
        } else step()
      }
      if (busy()) return wait()
      if (state.extra)
        steady(() => {
          state.extra = 0
          gap.current.style.height = ''
        })
      if (!state.touring) {
        steady(() => flushSync(() => setTouring(false)))
      } else if (matchMedia(WIDE).matches && !matchMedia(PINNED).matches) {
        // Too short a window to hold it still: show the current job.
        finish()
        show(last)
        rest()
      }
    }
    function wait(time = 180) {
      clearTimeout(idle)
      idle = setTimeout(rest, time)
    }

    const stop = new AbortController()
    const on = (type, act, more) =>
      addEventListener(type, act, {
        passive: true,
        signal: stop.signal,
        ...more,
      })
    on('scroll', () => {
      step()
      wait()
    })
    on('touchstart', () => (touching = true))
    for (const type of ['touchend', 'touchcancel'])
      on(type, (event) => {
        touching = event.touches.length > 0
        wait()
      })
    // Links glide down the page to a spot worked out in advance, so nothing may fold until they land.
    on(
      'click',
      (event) => {
        if (event.target.closest?.('a[href*="#"]')) {
          jumping = true
          wait(900)
        }
      },
      { capture: true },
    )
    wait()
    return () => {
      stop.abort()
      clearTimeout(idle)
    }
  }, [ids, last, show, settle, steady, finish])

  /** A year picked by hand ends the tour. */
  const pick = useCallback(
    (id) => {
      finish()
      show(id)
      dispatchEvent(new Event('scroll'))
    },
    [finish, show],
  )

  return { open, touring, run, gap, pick }
}
