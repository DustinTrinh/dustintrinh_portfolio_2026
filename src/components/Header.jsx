'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { useAway } from '@/components/useAway'
import logo from '@/images/logos/dawns.svg'
import { sections, site } from '@/data/site'

// Contact is at the foot of every page, so it never leaves the one you're on.
const linkTo = ({ id, page }) =>
  page ? `/${id}` : id === 'contact' ? '#contact' : `/#${id}`

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState(null)
  const [away, comeBack] = useAway()
  // Courses opens from Education, so it counts as part of it.
  const page = pathname.slice(1)
  const current = section ?? (page === 'courses' ? 'education' : page)

  // Mark the section that crosses the middle of the screen.
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const { id } = e.target
          setSection((was) => (e.isIntersecting ? id : was === id ? null : was))
        }),
      { rootMargin: '-45% 0px -55% 0px' },
    )
    document
      .querySelectorAll('main section[id], footer[id]')
      .forEach((s) => watch.observe(s))
    return () => {
      watch.disconnect()
      setSection(null)
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const close = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <header
      data-away={(away && !open) || undefined}
      // Someone moving through the page with the keyboard needs to see where they are.
      onFocus={(e) => e.target.matches(':focus-visible') && comeBack()}
      className="bar fixed inset-x-3 top-3 z-20 rounded-2xl bg-cream transition-[translate] duration-300 ease-out data-away:-translate-y-[calc(100%+1.5rem)] motion-reduce:transition-none min-[760px]:inset-x-[clamp(24px,5vw,80px)] min-[760px]:top-5"
    >
      <div className="flex h-14 items-center justify-between gap-4 pr-2 pl-4">
        <Link
          href="/"
          aria-label="Homepage"
          onClick={() => setOpen(false)}
          className="flex-none p-1"
        >
          <Image src={logo} alt="" className="h-8 w-8" unoptimized />
        </Link>
        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="h-11 rounded-xl px-4 font-bold"
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <a
            href={site.resume}
            className="flex h-11 items-center rounded-xl bg-ink px-4 font-bold text-cream hover:bg-brick"
          >
            Resume
          </a>
        </div>
        <nav
          id="menu"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full mt-2 rounded-2xl bg-cream p-3 lg:static lg:mt-0 lg:block lg:p-0`}
        >
          <ul className="grid lg:flex lg:items-center lg:gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={linkTo(s)}
                  onClick={() => setOpen(false)}
                  aria-current={current === s.id ? 'true' : undefined}
                  className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-shell aria-current:bg-shell lg:py-2 lg:text-base"
                >
                  {s.label}
                </Link>
              </li>
            ))}
            <li className="hidden lg:ml-2 lg:block">
              <a
                href={site.resume}
                className="flex h-10 items-center rounded-xl bg-ink px-4 text-base font-bold text-cream hover:bg-brick"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
