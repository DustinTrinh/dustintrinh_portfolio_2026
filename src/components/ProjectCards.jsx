'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { Stack } from '@/components/Stack'
import { cards } from '@/data/projects'

/** One big card at a time. The next one always peeks in, and nothing moves by itself. */
export function ProjectCards() {
  const [at, setAt] = useState(0)
  const track = useRef(null)

  // Follow swipes as well as buttons: the current card is the one nearest the start.
  useEffect(() => {
    const list = track.current
    function follow() {
      if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 2)
        return setAt(cards.length - 1)
      const start = list.children[0].offsetLeft
      const away = [...list.children].map((card) =>
        Math.abs(card.offsetLeft - start - list.scrollLeft),
      )
      setAt(away.indexOf(Math.min(...away)))
    }
    list.addEventListener('scroll', follow, { passive: true })
    return () => list.removeEventListener('scroll', follow)
  }, [])

  function go(to) {
    const list = track.current
    const card = list.children[Math.max(0, Math.min(cards.length - 1, to))]
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({
      left: card.offsetLeft - list.children[0].offsetLeft,
      behavior: calm ? 'instant' : 'smooth',
    })
  }

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    go(at + step)
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={onKeyDown}
      className="cards"
    >
      <ul ref={track} className="track">
        {cards.map((card, i) => (
          <li
            key={card.name}
            aria-label={`${i + 1} of ${cards.length}`}
            className="card"
            style={{ background: card.color }}
            onClick={() => i !== at && go(i)}
          >
            <div className="flex flex-col items-start">
              <h3 className="text-[2.125rem] leading-none lg:text-[3.25rem]">
                {card.name}
              </h3>
              <p className="mt-4 text-lg leading-snug lg:mt-5 lg:text-[1.3125rem]">
                {card.line}
              </p>
              <p className="mt-3 font-bold lg:text-lg">{card.role}</p>
              <Stack items={card.stack} className="mt-5" />
              {card.link && (
                <Link className="button solid mt-6" href={card.link.href}>
                  {card.link.label}
                </Link>
              )}
            </div>
            <Image
              src={card.art}
              alt={card.alt}
              sizes="(min-width: 1024px) 40rem, 80vw"
              className="card-art"
            />
          </li>
        ))}
      </ul>
      <div className="controls">
        <ul className="names">
          {cards.map((card, i) => (
            <li key={card.name}>
              <button
                type="button"
                aria-current={at === i ? 'true' : undefined}
                onClick={() => go(i)}
              >
                {card.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex gap-3">
          <button
            type="button"
            className="arrow back"
            aria-label="Previous project"
            disabled={at === 0}
            onClick={() => go(at - 1)}
          >
            <Arrow />
          </button>
          <button
            type="button"
            className="arrow"
            aria-label="Next project"
            disabled={at === cards.length - 1}
            onClick={() => go(at + 1)}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <p className="sr-only" role="status">
        {cards[at].name}, {at + 1} of {cards.length}
      </p>
    </div>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path
        d="M9 5l7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
