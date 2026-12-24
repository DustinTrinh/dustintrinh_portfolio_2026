'use client'

const COLORS = [
  '#f2bf6b',
  '#df8670',
  '#b9c48f',
  '#eda37c',
  '#f3dfcb',
  '#d6a294',
]
const ACROSS = 3

/** Toy blocks, three to a row, with the odd ones on top. They wiggle when touched. */
export function SkillPile({ label, items, shift }) {
  const top = items.length % ACROSS
  const rows = top ? [items.slice(0, top)] : []
  for (let i = top; i < items.length; i += ACROSS)
    rows.push(items.slice(i, i + ACROSS))

  function wiggle(event) {
    const block = event.target.closest('.toy')
    if (!block || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const row = block.parentElement
    rock(block, 1, 0)
    // Its neighbours and the blocks resting on it feel it too.
    rock(block.previousElementSibling, -0.35, 70)
    rock(block.nextElementSibling, 0.35, 70)
    const above = row.previousElementSibling?.children
    if (above) rock(above[[...row.children].indexOf(block)], 0.5, 110)
  }

  return (
    <div className="pile">
      <h3>{label}</h3>
      <ul onPointerOver={wiggle} onPointerDown={wiggle}>
        {rows.map((row, r) => (
          <li key={row[0]} style={{ zIndex: rows.length - r }}>
            <ul className="row">
              {row.map((skill, i) => {
                const [name, note] = skill.split(' (')
                const widest = Math.max(...name.split(' ').map(width))
                return (
                  <li
                    key={skill}
                    className="toy"
                    style={{
                      '--text': Math.min(0.2, 0.82 / widest).toFixed(3),
                      '--color':
                        COLORS[(shift + r * 2 + i + (r % 2)) % COLORS.length],
                    }}
                  >
                    <span className="cube">
                      <span>
                        {name}
                        {note && <small> ({note}</small>}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Roughly how wide a word is, so each one can be as big as its block allows.
function width(word) {
  let ems = 0
  for (const letter of word)
    ems += /[ijlrtf./]/.test(letter)
      ? 0.35
      : /[A-Zmw]/.test(letter)
        ? 0.7
        : 0.56
  return ems
}

function rock(block, size, delay) {
  const cube = block?.firstElementChild
  if (!cube || cube.getAnimations().length) return
  const lean = (turn, lift = 0) => ({
    rotate: `${turn * size}deg`,
    translate: `0 ${lift * Math.abs(size)}px`,
    easing: 'ease-in-out',
  })
  cube.animate(
    [
      lean(0),
      lean(-9, -9),
      lean(8, -6),
      lean(-6, -3),
      lean(4),
      lean(-2),
      lean(0),
    ],
    { duration: 760, delay },
  )
}
