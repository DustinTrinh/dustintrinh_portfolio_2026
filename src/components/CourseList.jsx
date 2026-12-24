'use client'

import { useEffect, useState } from 'react'

import courses from '@/data/courses'

const topics = [
  ['All', null],
  ['Python', 'Python'],
  ['Data', 'Data'],
  ['Databricks', 'Databricks'],
  ['AI', 'AI'],
  ['Java', 'Java'],
  ['Algorithms and design', 'DSA'],
]

// Each course sits in the first group it fits.
const groups = [
  ['Python and data', ['Python', 'Data']],
  ['Databricks', ['Databricks']],
  ['AI', ['AI']],
  ['Java', ['Java']],
  ['Algorithms and design', ['DSA']],
]
const groupOf = (c) =>
  groups.findIndex(([, skills]) => skills.some((s) => c.skills.includes(s)))

// In each group: the ones closest to my work first, making images last.
const rank = (c) => (c.first ? 0 : /image generation/i.test(c.name) ? 2 : 1)

export function CourseList() {
  const [topic, setTopic] = useState(null)
  const [query, setQuery] = useState('')

  // The homepage links straight to the AI ones.
  useEffect(() => {
    if (window.location.hash === '#ai') setTopic('AI')
  }, [])

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = courses.filter(
    (c) =>
      (!topic || c.skills.includes(topic)) &&
      words.every((w) =>
        `${c.name} ${c.platform.name} ${c.skills.join(' ')}`
          .toLowerCase()
          .includes(w),
      ),
  )

  return (
    <div className="band">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <input
          id="course-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search courses"
          placeholder="Search courses"
          className="h-12 w-full rounded-xl border-2 border-ink bg-cream px-4 text-base placeholder:text-soft sm:w-64"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Topic">
          {topics.map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={topic === value}
              onClick={() => setTopic(value)}
              className="h-11 rounded-xl bg-shell px-4 text-base font-semibold hover:bg-sand aria-pressed:bg-ink aria-pressed:text-cream"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {found.length} {found.length === 1 ? 'course' : 'courses'}
      </p>
      {groups.map(([label], i) => {
        const list = found
          .filter((c) => groupOf(c) === i)
          .sort((a, b) => rank(a) - rank(b))
        if (!list.length) return null
        return (
          <section
            key={label}
            className="mt-12 grid gap-x-12 gap-y-4 lg:grid-cols-[14rem_1fr]"
          >
            <h2 className="text-2xl leading-tight">{label}</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">
              {list.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center gap-4 border-t-2 border-[#f0d4c4] py-3"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1.0625rem] leading-snug font-bold tracking-normal">
                      {c.name}
                    </h3>
                    <p className="text-base text-soft">
                      {c.platform.name}
                      {c.year && `, ${c.year}`}
                    </p>
                  </div>
                  {c.cert && (
                    <a
                      className="link flex min-h-11 flex-none items-center text-base"
                      href={c.cert}
                      aria-label={`Certificate for ${c.name}`}
                    >
                      Certificate
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {!found.length && (
        <p className="mt-10 text-lg">
          No course matches that. Try another word, or pick “All”.
        </p>
      )}
    </div>
  )
}
