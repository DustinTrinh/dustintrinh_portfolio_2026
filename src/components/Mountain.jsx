import Image from 'next/image'

import { PHONE, ridgeAt, WIDE } from '@/components/trail'
import { useHiker } from '@/components/useHiker'
import sheet from '@/images/art/hiker.webp'
import phone from '@/images/art/mountains-phone.webp'
import wide from '@/images/art/mountains.webp'

/** The climb: one peak a year, each higher than the last, and a hiker who walks to the
    open one. The buttons with the job titles are in the timeline, so this is only a picture
    to a screen reader. */
export function Mountain({ jobs, open, pick }) {
  const { scene, hiker } = useHiker(open)

  return (
    <div ref={scene} className="mountain" aria-hidden="true">
      <Image
        src={wide}
        alt=""
        sizes="(min-width: 1350px) 2892px, 214vw"
        className="range for-wide"
      />
      <Image src={phone} alt="" sizes="100vw" className="range for-phone" />
      <Trail {...WIDE} className="for-wide" />
      <Trail {...PHONE} className="for-phone" />
      <div
        ref={hiker}
        className="hiker"
        style={{ backgroundImage: `url(${sheet.src})` }}
      />
      {jobs.map((job, i) => (
        <span
          key={job.id}
          className="mark"
          data-current={job.current || undefined}
          data-open={open === job.id || undefined}
          onClick={() => pick(job.id)}
          style={{
            '--x': WIDE.peaks[i],
            '--y': ridgeAt(WIDE, WIDE.peaks[i]),
            '--phone-x': PHONE.peaks[i],
            '--phone-y': ridgeAt(PHONE, PHONE.peaks[i]),
          }}
        >
          <Year {...job} />
        </span>
      ))}
    </div>
  )
}

/** What a balloon says. The job of today has no end year. */
export function Year({ year, current }) {
  return current ? (
    <span>
      {year} – <br />
      Present
    </span>
  ) : (
    year
  )
}

/** Dots along the ridge. The ones the hiker has passed are darker. */
function Trail({ ridge, view, className }) {
  const dots = `M${ridge.map(([x, y]) => `${x} ${y}`).join('L')}`
  return ['ahead', 'walked'].map((part) => (
    <svg key={part} className={`trail ${part} ${className}`} viewBox={view}>
      <path d={dots} />
    </svg>
  ))
}
