'use client'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

import { Container } from '@/components/Container'

import azureLogo from '@/images/skills_logo/azureLogo.svg'
import bashLogo from '@/images/skills_logo/bashLogo.svg'
import cssLogo from '@/images/skills_logo/cssLogo.svg'
import databricksLogo from '@/images/skills_logo/databricksLogo.svg'
import firebaseLogo from '@/images/skills_logo/firebaseLogo.svg'
import htmlLogo from '@/images/skills_logo/htmlLogo.svg'
import javaLogo from '@/images/skills_logo/javaLogo.svg'
import javascriptLogo from '@/images/skills_logo/javascriptLogo.svg'
import linuxLogo from '@/images/skills_logo/linuxLogo.svg'
import pssqlLogo from '@/images/skills_logo/pssqlLogo.svg'
import pythonLogo from '@/images/skills_logo/pythonLogo.svg'
import reactLogo from '@/images/skills_logo/reactLogo.svg'
import sqlLogo from '@/images/skills_logo/sqlLogo.svg'
import swiftLogo from '@/images/skills_logo/swiftLogo.svg'
import tailwindLogo from '@/images/skills_logo/tailwindLogo.svg'
import typescriptLogo from '@/images/skills_logo/typescriptLogo.svg'
import projects from '@/data/projects'

function TypewriterText({ words, className = '', loop = true }) {
  const { text, prefersReducedMotion } = useTypewriter(words, { loop })
  return (
    <span className={className}>
      {text}
      {!prefersReducedMotion ? (
        <span className="ml-1 inline-block animate-pulse text-black/60 dark:text-white/60">
          |
        </span>
      ) : null}
    </span>
  )
}

const contacts = [
  {
    label: 'Email',
    value: 'dustintrinh98@gmail.com',
    href: 'mailto:dustintrinh98@gmail.com',
    icon: 'mail',
  },
  {
    label: 'Phone',
    value: '(416) 825-5239',
    href: 'tel:+14168255239',
    icon: 'phone',
  },
  {
    label: 'GitHub',
    value: 'github.com/DustinTrinh',
    href: 'https://github.com/DustinTrinh',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/dustintrinh',
    href: 'https://www.linkedin.com/in/dustin-trinh-263ba5140/',
    icon: 'linkedin',
  },
]

const education = [
  {
    school: 'Seneca Polytechnic',
    program: 'Honours Bachelor of Software Development',
    graduation: 'Dec 2021',
    meta: 'Sep 2019 to Dec 2021 | GPA 3.6/4.0',
  },
  {
    school: 'Seneca Polytechnic',
    program: 'Computer Programming and Analysis Diploma',
    graduation: 'Aug 2019',
    meta: 'Sep 2016 to Aug 2019 | GPA 3.7/4.0',
  },
]

const timeline = [
  {
    id: 1,
    company: 'CIBC',
    title: 'Senior Back Developer',
    date: 'Jan 2026 to Present',
    datetime: '2026-01-01',
  },
  {
    id: 2,
    company: 'CIBC',
    title: 'Application Developer',
    date: 'Jan 2022 to Dec 2025',
    datetime: '2022-01-01',
  },
  {
    id: 3,
    company: 'CGI',
    title: 'Java Developer Co-op',
    date: 'Jan 2021 to Aug 2021',
    datetime: '2021-01-01',
  },
  {
    id: 4,
    company: 'CIBC',
    title: 'Application Developer Co-op',
    date: 'Sep 2018 to Apr 2019',
    datetime: '2021-01-01',
  },
]

const techStack = [
  // Web technologies
  { name: 'React', logo: reactLogo },
  { name: 'TypeScript', logo: typescriptLogo },
  { name: 'JavaScript', logo: javascriptLogo },
  { name: 'Tailwind CSS', logo: tailwindLogo },
  { name: 'HTML', logo: htmlLogo },
  { name: 'CSS', logo: cssLogo },

  // Programming languages
  { name: 'Swift', logo: swiftLogo },
  { name: 'Python', logo: pythonLogo },
  { name: 'Java', logo: javaLogo },

  // Mobile dev
  { name: 'Firebase', logo: firebaseLogo },

  // Data and databases
  { name: 'SQL', logo: sqlLogo },
  { name: 'PL/SQL', logo: pssqlLogo },
  { name: 'Databricks', logo: databricksLogo },

  // DevOps and OS
  { name: 'Linux', logo: linuxLogo },
  { name: 'Bash', logo: bashLogo },

  // Cloud
  { name: 'Azure', logo: azureLogo },
]

function ContactIcon({ name, className }) {
  if (name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          d="M4.75 6.5h14.5A2.75 2.75 0 0 1 22 9.25v5.5A2.75 2.75 0 0 1 19.25 17.5H4.75A2.75 2.75 0 0 1 2 14.75v-5.5A2.75 2.75 0 0 1 4.75 6.5Zm0 1.5a1.25 1.25 0 0 0-1.25 1.25v.2l8.02 4.63a.92.92 0 0 0 .96 0L20.5 9.45v-.2A1.25 1.25 0 0 0 19.25 8H4.75Zm15.75 3.17-7.27 4.2a2.42 2.42 0 0 1-2.46 0L3.5 11.17v3.58A1.25 1.25 0 0 0 4.75 16h14.5a1.25 1.25 0 0 0 1.25-1.25v-3.58Z"
        />
      </svg>
    )
  }

  if (name === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          d="M7.5 3.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V6a2.5 2.5 0 0 0-2.5-2.5h-9ZM7 6a.5.5 0 0 1 .5-.5h9A.5.5 0 0 1 17 6v12a.5.5 0 0 1-.5.5h-9A.5.5 0 0 1 7 18V6Zm5 12.75a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        />
      </svg>
    )
  }

  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.8-.25.8-.56v-2.06c-3.25.71-3.94-1.38-3.94-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.26 3.4.96.1-.75.4-1.26.73-1.55-2.6-.3-5.33-1.3-5.33-5.77 0-1.27.46-2.31 1.2-3.12-.12-.3-.52-1.5.12-3.12 0 0 .98-.31 3.2 1.19a11.06 11.06 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.62.24 2.82.12 3.12.75.81 1.2 1.85 1.2 3.12 0 4.48-2.73 5.47-5.34 5.76.41.36.78 1.08.78 2.18v3.23c0 .31.21.68.81.56A11.5 11.5 0 0 0 12 .5Z"
        />
      </svg>
    )
  }

  // linkedin
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.56c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.66H9.32V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.42v6.32ZM5.34 7.44a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"
      />
    </svg>
  )
}

function ContactRow({ item }) {
  return (
    <a
      href={item.href}
      target={item.href.startsWith('http') ? '_blank' : undefined}
      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
      className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 transition hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-50 ring-1 ring-zinc-200 dark:bg-black/20 dark:ring-white/10">
        <ContactIcon
          name={item.icon}
          className="h-5 w-5 text-black/80 dark:text-white/80"
        />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-black/70 dark:text-white/70">
          {item.label}
        </div>
        <div className="truncate text-sm font-medium text-black group-hover:text-black dark:text-white dark:group-hover:text-white">
          {item.value}
        </div>
      </div>
    </a>
  )
}

function WorkTimeline({ className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 ${className}`}
    >
      <h2 className="text-sm font-semibold text-black dark:text-white">
        Work Experience
      </h2>
      <p className="mt-2 text-sm text-black/65 dark:text-white/65">
        Company, role, and timeline.
      </p>

      <div className="mt-6 flow-root">
        <ul role="list" className="-mb-8">
          {timeline.map((event, eventIdx) => (
            <li
              key={`${event.company}-${event.title}-${event.datetime}-${eventIdx}`}
            >
              <div className="relative pb-8">
                {eventIdx !== timeline.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-black/10 dark:bg-white/10"
                  />
                ) : null}

                <div className="relative flex space-x-3">
                  <div>
                    <span className="flex h-8 w-8 items-center justify-center">
                      <span className="h-2.5 w-2.5 rounded-full bg-black/70 dark:bg-white/70" />
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                    <div className="min-w-0">
                      <p className="text-sm text-black/75 dark:text-white/75">
                        <span className="font-semibold text-black dark:text-white">
                          {event.company}
                        </span>
                        <span className="text-black/55 dark:text-white/55">
                          {' '}
                          |{' '}
                        </span>
                        <span className="text-black/80 dark:text-white/80">
                          {event.title}
                        </span>
                      </p>
                    </div>
                    <div className="text-right text-sm whitespace-nowrap text-black/55 dark:text-white/55">
                      <time dateTime={event.datetime}>{event.date}</time>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function EducationMiniCard({ item, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200 bg-white p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 ${className}`}
    >
      <h3 className="text-sm font-semibold text-black dark:text-white">
        {item.program}
      </h3>
      <div className="mt-3 space-y-1 text-sm text-black/70 dark:text-white/70">
        <p>
          <span className="font-semibold text-black/80 dark:text-white/80">
            School:
          </span>{' '}
          {item.school}
        </p>
        <p>
          <span className="font-semibold text-black/80 dark:text-white/80">
            Graduation:
          </span>{' '}
          {item.graduation}
        </p>
      </div>
    </div>
  )
}

function TechStackCard() {
  return (
    <div className="mx-auto max-w-5xl rounded-2xl bg-[#F7F7F7] p-6 dark:bg-white/5">
      <h2 className="text-sm font-semibold text-black dark:text-white">
        Tech Stack
      </h2>
      <p className="mt-2 text-sm text-black/65 dark:text-white/65">
        Tools and technologies I use most across iOS, web, and backend.
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-black/10">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-4 py-4 pr-4 motion-reduce:animate-none">
          {[...techStack, ...techStack].map((t, idx) => (
            <div
              key={`${t.name}-${idx}`}
              className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 dark:bg-black/20"
            >
              <img
                src={t.logo.src || t.logo}
                alt=""
                className="h-7 w-7 object-contain"
              />
              <div className="text-xs font-semibold whitespace-nowrap text-black/80 dark:text-white/80">
                {t.name}
              </div>
            </div>
          ))}
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </div>
    </div>
  )
}

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

function ProjectsCardSection() {
  return (
    <div className="mx-auto max-w-5xl rounded-2xl bg-[#F7F7F7] p-6 dark:bg-white/5">
      <h2 className="text-sm font-semibold text-black dark:text-white">
        Projects
      </h2>
      <p className="mt-2 text-sm text-black/65 dark:text-white/65">
        A selection of things I've built. Click a card to view the project.
      </p>
      <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white sm:grid sm:grid-cols-2 sm:divide-y-0 dark:divide-white/10 dark:border-white/10 dark:bg-black/20">
        {projects.map((project, projectIdx) => (
          <div
            key={project.id}
            className={classNames(
              projectIdx === 0
                ? 'rounded-tl-lg rounded-tr-lg sm:rounded-tr-none'
                : '',
              projectIdx === 1 ? 'sm:rounded-tr-lg' : '',
              projectIdx === projects.length - 2 ? 'sm:rounded-bl-lg' : '',
              projectIdx === projects.length - 1
                ? 'rounded-br-lg rounded-bl-lg sm:rounded-bl-none'
                : '',
              'group relative border-zinc-200 bg-white p-6 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-red-500 sm:odd:not-nth-last-2:border-b sm:even:border-l sm:even:not-last:border-b dark:border-white/10 dark:bg-black/20',
            )}
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-50 ring-1 ring-zinc-200 dark:bg-white/5 dark:ring-white/10">
                <img
                  src={project.logo?.src || project.logo}
                  alt=""
                  className="h-7 w-7 object-contain"
                />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-black dark:text-white">
                  <a
                    href={project.link?.href}
                    target={
                      project.link?.href?.startsWith('http')
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      project.link?.href?.startsWith('http')
                        ? 'noreferrer'
                        : undefined
                    }
                    className="focus:outline-none"
                  >
                    <span aria-hidden="true" className="absolute inset-0" />
                    {project.name}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-black/65 dark:text-white/65">
                  {project.tagline || project.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none text-black/40 group-hover:text-black/80 dark:text-white/40 dark:group-hover:text-white/80"
              >
                <svg
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                >
                  <path d="M20 4h1a1 1 0 0 0-1-1v1Zm-1 12a1 1 0 1 0 2 0h-2ZM8 3a1 1 0 0 0 0 2V3ZM3.293 19.293a1 1 0 1 0 1.414 1.414l-1.414-1.414ZM19 4v12h2V4h-2Zm1-1H8v2h12V3Zm-.707.293-16 16 1.414 1.414 16-16-1.414-1.414Z" />
                </svg>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Page() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setIsResumeOpen(false)
    }
    if (isResumeOpen) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isResumeOpen])

  return (
    <div className="relative overflow-hidden">
      <Container className="relative">
        <div className="py-16">
          <div className="space-y-12">
            <div className="relative isolate flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-white/10 p-6 text-center backdrop-blur dark:border-white/10 dark:bg-black/20">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-2xl sm:-top-80"
              >
                <div
                  style={{
                    clipPath:
                      'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                  }}
                  className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-30 bg-gradient-to-tr from-[#D91817] to-[#E07819] opacity-55 sm:left-[calc(50%-20rem)] sm:w-[72rem]"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-2xl sm:top-[calc(100%-18rem)]"
              >
                <div
                  style={{
                    clipPath:
                      'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                  }}
                  className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-[#D91817] to-[#E07819] opacity-55 sm:left-[calc(50%+24rem)] sm:w-[72rem]"
                />
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-white">
                <TypewriterText
                  words={['Welcome to my portfolio.', 'Hi, Dustin Trinh here.']}
                  loop={false}
                />
              </h1>

              <p className="mt-8 text-lg font-medium text-pretty text-black/60 sm:text-xl/8 dark:text-white/60">
                <TypewriterText
                  words={['Software Developer | iOS | Web | AI Explorer']}
                  loop={false}
                />
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center justify-center rounded-md bg-black/10 px-4 py-2 text-sm font-semibold text-black ring-1 ring-black/15 transition hover:bg-black/15 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white/20 focus:outline-none dark:bg-white/10 dark:text-white dark:ring-white/15 dark:hover:bg-white/15 dark:focus:ring-offset-black/20"
                >
                  View Resume
                </button>
              </div>
            </div>

            <div className="mx-auto max-w-5xl rounded-2xl bg-[#F7F7F7] p-6 dark:bg-white/5">
              {' '}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
                <div className="flex h-full flex-col gap-6 lg:col-span-2">
                  <div className="flex-1 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-black/20">
                    <h2 className="text-sm font-semibold text-black dark:text-white">
                      About
                    </h2>
                    <div className="mt-4 space-y-4 text-sm leading-6 text-black/75 dark:text-white/75">
                      <p>
                        I’m a Toronto-based software developer currently working
                        at CIBC, where I support and enhance large-scale systems
                        through database development and automation. Most days
                        that means writing PL/SQL, Bash, and Python to improve
                        performance, keep environments healthy, and unblock
                        teams when jobs fail.
                      </p>
                      <p>
                        Outside of work, I stay sharp by continuously building
                        and experimenting. I rotate between iOS, web, and AI
                        topics, ship small projects to validate ideas, and keep
                        improving my fundamentals in architecture, data, and
                        performance.
                      </p>
                    </div>
                  </div>

                  <WorkTimeline className="flex-1 bg-white dark:bg-black/20" />
                </div>

                <div className="flex h-full flex-col gap-6">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-black/20">
                    <h2 className="text-sm font-semibold text-black dark:text-white">
                      Get in Touch
                    </h2>
                    <div className="mt-4 space-y-3">
                      {contacts.map((c) => (
                        <ContactRow key={c.label} item={c} />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-6">
                    {education.map((e) => (
                      <EducationMiniCard
                        key={`${e.school}-${e.program}`}
                        item={e}
                        className="flex-1 bg-white dark:bg-black/20"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <TechStackCard />
            <ProjectsCardSection />
          </div>
        </div>
      </Container>
      {isResumeOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 p-4 backdrop-blur-sm dark:bg-black/70"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsResumeOpen(false)
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-xl bg-white ring-1 ring-black/10 dark:bg-zinc-900 dark:ring-white/10">
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 dark:border-white/10">
              <div className="text-sm font-semibold text-black dark:text-white">
                Resume
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/NguyenTrinh_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md bg-black/5 px-3 py-1.5 text-xs font-semibold text-black ring-1 ring-black/10 transition hover:bg-black/10 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:hover:bg-white/10"
                >
                  Open in new tab
                </a>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(false)}
                  className="rounded-md bg-black/5 px-3 py-1.5 text-xs font-semibold text-black ring-1 ring-black/10 transition hover:bg-black/10 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="h-[80vh] bg-white dark:bg-black">
              <iframe
                title="Resume PDF"
                src="/NguyenTrinh_Resume.pdf#view=FitH"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

// Optional: respect reduced motion
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(Boolean(media.matches))
    onChange()
    media.addEventListener?.('change', onChange)
    return () => media.removeEventListener?.('change', onChange)
  }, [])

  return reduced
}

function useTypewriter(words, opts = {}) {
  const { typeSpeed = 55, deleteSpeed = 35, pauseMs = 900, loop = true } = opts
  const prefersReducedMotion = usePrefersReducedMotion()

  const stableWords = useMemo(
    () => (Array.isArray(words) && words.length ? words : ['']),
    [words],
  )

  const [wordIndex, setWordIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return

    const current = stableWords[wordIndex] || ''

    // Put it RIGHT HERE (before any other typing/deleting logic)
    if (
      !loop &&
      wordIndex === stableWords.length - 1 &&
      subIndex === current.length
    ) {
      return
    }

    if (!isDeleting && subIndex === current.length) {
      if (!loop) {
        const t = setTimeout(() => {
          if (wordIndex < stableWords.length - 1) {
            setWordIndex((w) => w + 1)
            setSubIndex(0)
          }
        }, pauseMs)
        return () => clearTimeout(t)
      }

      const t = setTimeout(() => setIsDeleting(true), pauseMs)
      return () => clearTimeout(t)
    }

    if (isDeleting && subIndex === 0) {
      const nextIndex = wordIndex + 1
      const next = loop
        ? nextIndex % stableWords.length
        : Math.min(nextIndex, stableWords.length - 1)
      const t = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex(next)
      }, 250)
      return () => clearTimeout(t)
    }

    const speed = isDeleting ? deleteSpeed : typeSpeed
    const t = setTimeout(
      () => setSubIndex((v) => v + (isDeleting ? -1 : 1)),
      speed,
    )
    return () => clearTimeout(t)
  }, [
    stableWords,
    wordIndex,
    subIndex,
    isDeleting,
    typeSpeed,
    deleteSpeed,
    pauseMs,
    loop,
    prefersReducedMotion,
  ])

  const current = stableWords[wordIndex] || ''
  const text = prefersReducedMotion ? current : current.substring(0, subIndex)

  return { text, prefersReducedMotion }
}
