'use client'

/** Toy bricks, each as wide as its word, stacked in rows. They wiggle when touched.
    `rows` says how many bricks go in each row, on a phone, a tablet and a computer. */
export function SkillPile({ label, items, rows, shades }) {
  const phone = place(rows.phone)
  const tablet = place(rows.tablet ?? rows.phone)
  const desk = place(rows.desk)

  function wiggle(event) {
    const brick = event.target.closest('.toy')
    if (!brick || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    rock(brick, 1, 0)
    // Its neighbours and the bricks resting on it feel it too.
    for (const other of brick.parentElement.querySelectorAll('.toy')) {
      const side = other.offsetLeft - brick.offsetLeft
      if (other.offsetTop === brick.offsetTop) {
        const next =
          side > 0
            ? side - brick.offsetWidth < 12
            : -side - other.offsetWidth < 12
        if (side && next) rock(other, Math.sign(side) * 0.35, 70)
      } else if (
        Math.abs(other.offsetTop + other.offsetHeight - brick.offsetTop) < 3 &&
        side < brick.offsetWidth * 0.75 &&
        side + other.offsetWidth > brick.offsetWidth * 0.25
      )
        rock(other, 0.5, 110)
    }
  }

  return (
    <div className="pile">
      <h3>{label}</h3>
      <ul onPointerOver={wiggle} onPointerDown={wiggle}>
        {items.flatMap((skill, i) => {
          const [name, note] = skill.split(' (')
          const ends = [
            phone[i].last && 'phone',
            tablet[i].last && 'tablet',
            desk[i].last && 'desk',
          ].filter(Boolean)
          return [
            <li
              key={skill}
              className="toy"
              style={{
                '--phone': phone[i].layer,
                '--phone-step': phone[i].step,
                '--tablet': tablet[i].layer,
                '--tablet-step': tablet[i].step,
                '--desk': desk[i].layer,
                '--desk-step': desk[i].step,
                '--color': shades[(desk[i].row * 2 + desk[i].col) % 3],
              }}
            >
              <span className="cube">
                <span>{name}</span>
                {note && <small> ({note}</small>}
              </span>
            </li>,
            ends.length > 0 && i < items.length - 1 && (
              <li
                key={`${skill} ends a row`}
                className={`turn ${ends.join(' ')}`}
                aria-hidden="true"
              />
            ),
          ]
        })}
      </ul>
    </div>
  )
}

// Where each brick goes. It is drawn over the bricks below it and to its left.
function place(rows) {
  return rows.flatMap((count, row) =>
    Array.from({ length: count }, (_, col) => ({
      row,
      col,
      last: col === count - 1,
      layer: (rows.length - row) * 10 + col,
      step: (rows.length - row) % 2 ? 0 : 1,
    })),
  )
}

function rock(brick, size, delay) {
  const cube = brick.firstElementChild
  if (cube.getAnimations().length) return
  const lean = (turn, lift = 0) => ({
    rotate: `${turn * size}deg`,
    translate: `0 ${lift * Math.abs(size)}px`,
    easing: 'ease-in-out',
  })
  cube.animate(
    [
      lean(0),
      lean(-7, -9),
      lean(6, -6),
      lean(-4, -3),
      lean(3),
      lean(-1.5),
      lean(0),
    ],
    { duration: 760, delay },
  )
}
