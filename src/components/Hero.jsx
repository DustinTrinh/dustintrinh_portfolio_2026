'use client'

import { useEffect, useRef } from 'react'

import { STEPS } from '@/components/film/plan'
import { day, night, site } from '@/data/site'

export function Hero() {
  const hero = useRef(null)

  useEffect(() => {
    const stop = new AbortController()
    // The name and links are readable straight away. The film loads after them.
    import('@/components/film/film')
      .then(({ mountFilm }) => mountFilm(hero.current, stop.signal))
      .catch((error) => {
        console.warn('The film could not play.', error)
        hero.current?.classList.add('no-film')
      })
    return () => stop.abort()
  }, [])

  return (
    <section id="hero" ref={hero}>
      <div id="stage" aria-hidden="true">
        <div id="shade" />
        <div id="tags" />
      </div>
      <div className="copy">
        <h1>{site.name}</h1>
        <p className="role">{site.role}</p>
        <div className="doors">
          <a href="#experience">
            <b>{day.door}</b>
            <span>{day.text}</span>
            <u>{day.link}</u>
          </a>
          <a className="dark" href="#projects">
            <b>{night.door}</b>
            <span>{night.text}</span>
            <u>{night.link}</u>
          </a>
        </div>
        <a className="button resume" href={site.resume}>
          Resume, 1 page
        </a>
      </div>
      <div id="rail">
        <ol id="steps" aria-label="How I work">
          {STEPS.map(({ name, parts }) => (
            <li key={name}>
              <div className="bars" aria-hidden="true">
                {(parts ?? [name]).map((part) => (
                  <i key={part}>
                    <b />
                  </i>
                ))}
              </div>
              <span>{name}</span>
              {parts && (
                <div className="parts">
                  {parts.map((part) => (
                    <em key={part}>{part}</em>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
        <p className="now" aria-hidden="true">
          <b id="now" />
          <b id="sub" />
        </p>
        <p id="line" aria-hidden="true">
          <code id="code" style={{ font: 'inherit' }} />
        </p>
      </div>
    </section>
  )
}
