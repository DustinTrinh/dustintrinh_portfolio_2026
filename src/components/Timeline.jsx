'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Image from 'next/image'

import { Stack } from '@/components/Stack'
import { useTruck } from '@/components/useTruck'
import { timeline as jobs } from '@/data/experience'
import sheet from '@/images/art/truck-sheet.webp'

/** Every stop shows its year, title and company. The open one shows its details:
    under the line on a wide screen, under its own stop on a phone. */
export function Timeline() {
  const [open, setOpen] = useState(jobs.at(-1).id)
  const buttons = useRef({})
  const { line, truck } = useTruck(open)

  function show(id) {
    const button = buttons.current[id]
    const top = button.getBoundingClientRect().top
    flushSync(() => setOpen(id))
    // On a phone, a job closing further up would pull the page along with it.
    const moved = button.getBoundingClientRect().top - top
    if (moved) scrollBy({ top: moved, behavior: 'instant' })
  }

  function onKeyDown(event) {
    const at = jobs.findIndex((job) => job.id === open)
    const to = {
      ArrowRight: at + 1,
      ArrowDown: at + 1,
      ArrowLeft: at - 1,
      ArrowUp: at - 1,
      Home: 0,
      End: jobs.length - 1,
    }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const job = jobs[Math.max(0, Math.min(jobs.length - 1, to))]
    show(job.id)
    buttons.current[job.id].focus()
  }

  return (
    <div ref={line} className="timeline">
      <div
        ref={truck}
        className="truck"
        aria-hidden="true"
        style={{ backgroundImage: `url(${sheet.src})` }}
      />
      {jobs.map((job, i) => (
        <div key={job.id} className={job.current ? 'current' : 'contents'}>
          <h3 className="stop" style={{ '--column': i + 1 }}>
            <button
              type="button"
              ref={(node) => {
                buttons.current[job.id] = node
              }}
              aria-expanded={open === job.id}
              aria-controls={`job-${job.id}`}
              onClick={() => show(job.id)}
              onKeyDown={onKeyDown}
            >
              <span className="year">{job.year}</span>
              {job.current && (
                <>
                  <span className="sr-only"> to </span>
                  <span className="road" />
                  <span className="present">Present</span>
                </>
              )}
              <span className="dot" />
              <span className="what">
                <b>{job.title}</b> <span>{job.company}</span>
              </span>
            </button>
          </h3>
          <Job {...job} open={open === job.id} />
          {job.current && (
            <p className="until" aria-hidden="true">
              Present
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

function Job({ id, title, dates, note, points, stack, art, more, open }) {
  return (
    <div id={`job-${id}`} className="job" data-open={open || undefined}>
      <div>
        <p className="hidden text-[2.375rem] leading-none font-extrabold tracking-tight lg:block">
          {title}
        </p>
        <p className="text-soft lg:mt-4">
          {dates}
          <br />
          {note}
        </p>
        <ul className="mt-5 grid gap-4 lg:mt-6">
          {points.map((point) => (
            <li key={point} className="point">
              {point}
            </li>
          ))}
        </ul>
        <Stack items={stack} className="mt-6" />
      </div>
      <div className="order-first lg:order-none">
        <Image
          src={art}
          alt=""
          sizes="(min-width: 1024px) 44rem, 90vw"
          className="w-full max-w-sm lg:max-w-none"
        />
        {more && (
          <div className="more">
            {more.map((model) => (
              <Image key={model.src} src={model} alt="" sizes="14rem" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
