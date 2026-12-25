import { useCallback, useEffect, useState } from 'react'

/** True while someone scrolls down the page, so the bar can get out of the way. Scrolling back
    up a little brings it back, and so does the top of the page. */
export function useAway() {
  const [away, setAway] = useState(false)

  useEffect(() => {
    let last = scrollY
    let turn = scrollY
    let down = true
    let height = 0

    function onScroll() {
      const tall = document.documentElement.scrollHeight
      // A phone lets the page bounce past both ends.
      const y = Math.max(0, Math.min(scrollY, tall - innerHeight))
      // The work timeline folds and unfolds, and moves the page itself to keep it steady.
      const moved = tall === height || !height
      height = tall
      if (!moved) turn = y
      else if (y !== last && y > last !== down) {
        down = y > last
        turn = last
      }
      last = y
      if (y < 80 || turn - y > 40) setAway(false)
      else if (y - turn > 12) setAway(true)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return [away, useCallback(() => setAway(false), [])]
}
