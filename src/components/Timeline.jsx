'use client'

import { Fragment, useRef } from 'react'
import Image from 'next/image'

import { Mountain, Year } from '@/components/Mountain'
import { Stack } from '@/components/Stack'
import { useTour } from '@/components/useTour'
import { ridgeAt, WIDE } from '@/components/trail'
import { timeline as jobs } from '@/data/experience'

const IDS = jobs.map((job) => job.id)

/** Every stop shows its year, title and company. The open one shows its details:
    under the mountain on a wide screen, under its own stop on a phone. */
export function Timeline() {
  const buttons = useRef({})
  const { open, touring, run, gap, pick } = useTour(IDS)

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
    pick(job.id)
    buttons.current[job.id].focus()
  }

  /** Tapping a peak on a phone also brings that job up to the mountain. */
  function visit(id) {
    pick(id)
    buttons.current[id].parentElement.scrollIntoView()
  }

  return (
    <>
      <div ref={gap} />
      <h2 className="title">Work Experience</h2>
      <p className="mt-4 text-lg">Every year, I climb a little higher.</p>
      <div ref={run} className="run" data-touring={touring || undefined}>
        <div className="timeline">
          <Mountain jobs={jobs} open={open} pick={visit} />
          {jobs.map((job, i) => (
            <Fragment key={job.id}>
              <h3
                className="stop"
                style={{
                  '--x': WIDE.peaks[i],
                  '--y': ridgeAt(WIDE, WIDE.peaks[i]),
                }}
              >
                <button
                  type="button"
                  ref={(node) => {
                    buttons.current[job.id] = node
                  }}
                  aria-expanded={open === job.id}
                  aria-controls={`job-${job.id}`}
                  onClick={() => pick(job.id)}
                  onKeyDown={onKeyDown}
                >
                  <span
                    className="year"
                    data-current={job.current || undefined}
                  >
                    <Year {...job} />
                  </span>
                  <span className="what">
                    <b>{job.title}</b> <span>{job.company}</span>
                  </span>
                </button>
              </h3>
              <Job {...job} open={open === job.id} />
            </Fragment>
          ))}
        </div>
      </div>
    </>
  )
}

function Job({ id, title, dates, note, points, stack, art, more, open }) {
  return (
    <div id={`job-${id}`} className="job" data-open={open || undefined}>
      <div>
        <p className="job-title hidden text-[2.375rem] leading-none font-extrabold tracking-tight lg:block">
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
      <div className="job-art">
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
