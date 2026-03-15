'use client'
import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import Image from 'next/image'
import { useMemo, useState } from 'react'

import { SimpleLayout } from '@/components/SimpleLayout'
import Azure_badge from '@/images/Azure_badge.png'
import courses from '@/data/courses'

const certificates = [
  {
    id: 'az-900',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    href: 'https://www.credly.com/badges/32c0bbaa-c9e5-4f93-8ae7-2e78f840f465/public_url',
    badge: Azure_badge,
  },
]

const skills = [
  { name: 'SQL', level: 4 },
  { name: 'PL/SQL', level: 4 },
  { name: 'MySQL', level: 4 },
  { name: 'Python', level: 4 },
  { name: 'Linux', level: 4 },
  { name: 'Bash', level: 4 },
  { name: 'AutoSys', level: 4 },
  { name: 'Java', level: 3 },

  { name: 'React', level: 4 },
  { name: 'Tailwind CSS', level: 4 },
  { name: 'Web Development', level: 4 },
  { name: 'JavaScript', level: 4 },
  { name: 'HTML5', level: 4 },
  { name: 'CSS', level: 4 },
  { name: 'JSON', level: 4 },
  { name: 'jQuery', level: 3 },

  { name: 'iOS Development', level: 4 },
  { name: 'Swift', level: 4 },
  { name: 'SwiftUI', level: 4 },
  { name: 'Firebase', level: 4 },
  { name: 'Core Data', level: 4 },
  { name: 'XCTest', level: 4 },
  { name: 'XCUITest', level: 3 },
  { name: 'Mobile Application Development', level: 4 },

  { name: 'Software Design', level: 4 },
  { name: 'Object-Oriented Programming (OOP)', level: 4 },
  { name: 'Object-Oriented Design', level: 4 },
  { name: 'Data Structures', level: 4 },
  { name: 'Algorithms', level: 4 },
  { name: 'Problem Solving', level: 4 },
  { name: 'UML', level: 3 },
  { name: 'SDLC', level: 4 },

  { name: 'Git', level: 4 },
  { name: 'Agile Methodologies', level: 4 },
  { name: 'Scrum', level: 4 },
  { name: 'Project Management', level: 3 },

  { name: 'Communication', level: 4 },
  { name: 'Teamwork', level: 4 },
  { name: 'Time Management', level: 4 },

  { name: 'C++', level: 3 },
  { name: 'C', level: 3 },
]

function PageSection({ title, description, children }) {
  return (
    <section>
      <div className="w-full">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-base text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        ) : null}
        <div className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          {children}
        </div>
      </div>
    </section>
  )
}

function ToolsSection({ children, ...props }) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({ title, meta, href, children }) {
  return (
    <Card as="li">
      <div className="space-y-1">
        <Card.Title as="h3" href={href}>
          {title}
        </Card.Title>
        {meta ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{meta}</p>
        ) : null}
      </div>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

function CertificateCard({ title, href, badge }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none dark:border-white/10 dark:bg-black/20 dark:hover:bg-white/10 dark:focus-visible:ring-offset-zinc-900"
      aria-label={title}
    >
      <div className="flex h-full flex-col p-4 sm:p-6">
        <div className="flex flex-1 items-center justify-center">
          <Image
            src={badge}
            alt=""
            className="h-24 w-24 object-contain"
            priority={false}
          />
        </div>

        <div className="mt-4 border-t border-zinc-200 pt-4 text-center dark:border-zinc-800">
          <p className="text-sm font-semibold text-zinc-900 group-hover:text-red-600 dark:text-zinc-100 dark:group-hover:text-red-400">
            {title}
          </p>
        </div>
      </div>
    </a>
  )
}

function CourseCard({ title, platform, href }) {
  const isDisabled = !href

  return (
    <a
      href={href || '#'}
      target={isDisabled ? undefined : '_blank'}
      rel={isDisabled ? undefined : 'noreferrer'}
      aria-disabled={isDisabled ? 'true' : undefined}
      onClick={(e) => {
        if (isDisabled) e.preventDefault()
      }}
      className={
        'group block h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none dark:border-white/10 dark:bg-black/20 dark:hover:bg-white/10 dark:focus-visible:ring-offset-zinc-900' +
        (isDisabled ? ' cursor-not-allowed opacity-60' : ' cursor-pointer')
      }
      aria-label={title}
    >
      <div className="flex h-full flex-col p-4 sm:p-6">
        <div className="flex flex-1 flex-col items-center justify-center">
          {platform?.logo ? (
            <Image
              src={platform.logo}
              alt=""
              className="h-10 w-10 object-contain opacity-90 dark:opacity-100"
              priority={false}
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700 ring-1 ring-zinc-900/10 dark:bg-white/10 dark:text-zinc-200 dark:ring-white/10">
              {(platform?.name || 'Course')
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')
                .toUpperCase()}
            </div>
          )}
          <p className="mt-2 text-xs font-medium text-zinc-600 dark:text-zinc-300">
            {platform?.name}
          </p>
        </div>

        <div className="mt-4 border-t border-zinc-200 pt-4 text-center dark:border-zinc-800">
          <p className="text-sm font-semibold text-zinc-900 group-hover:text-red-600 dark:text-zinc-100 dark:group-hover:text-red-400">
            {title}
          </p>
        </div>
      </div>
    </a>
  )
}

function TagPill({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 transition ' +
        (selected
          ? 'bg-red-500/10 text-red-700 ring-red-500/30 hover:bg-red-500/15 dark:bg-red-400/10 dark:text-red-200 dark:ring-red-400/30'
          : 'bg-zinc-50 text-zinc-700 ring-zinc-900/10 hover:bg-zinc-100 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-white/10')
      }
      aria-pressed={selected}
    >
      {label}
    </button>
  )
}

function CoursesCard({ items }) {
  const [query, setQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [expanded, setExpanded] = useState(false)

  const allTags = useMemo(() => {
    const set = new Set()
    for (const c of items) {
      for (const t of c.skills || []) set.add(t)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((c) => {
      const matchesQuery = !q || c.name.toLowerCase().includes(q)
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((t) => (c.skills || []).includes(t))
      return matchesQuery && matchesTags
    })
  }, [items, query, selectedTags])

  function toggleTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-black/20">
      {/* Header */}
      <div className="px-4 py-5 sm:p-6">
        <div className="relative w-full">
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses"
            className="w-full rounded-md border border-zinc-200 bg-white py-2 pr-3 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none dark:border-white/10 dark:bg-black/20 dark:text-zinc-100"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <TagPill
              key={tag}
              label={tag}
              selected={selectedTags.includes(tag)}
              onClick={() => toggleTag(tag)}
            />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-5 sm:p-6 dark:border-white/10 dark:bg-black/10">
        <div
          className={
            (expanded
              ? 'max-h-[42rem] min-h-[22rem] overflow-auto pr-2'
              : 'max-h-[22rem] min-h-[22rem] overflow-hidden') +
            ' rounded-lg p-2'
          }
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((course) => (
              <div key={course.name} className="aspect-square">
                <CourseCard
                  title={course.name}
                  platform={course.platform}
                  href={course.cert}
                />
              </div>
            ))}

            {filtered.length === 0 ? (
              <div className="col-span-2 sm:col-span-3 lg:col-span-4">
                <div className="rounded-lg border border-dashed border-zinc-200 bg-white p-8 text-center text-sm text-zinc-600 dark:border-white/10 dark:bg-gray-900/30 dark:text-zinc-200">
                  No courses match your search.
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-4 sm:px-6 dark:border-white/10 dark:bg-black/10">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="block w-full rounded-md bg-red-500 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-red-400 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none dark:focus-visible:ring-offset-zinc-900"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      </div>
    </div>
  )
}

function MagnifyingGlassIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 1 0 3.377 10.01l3.056 3.057a.75.75 0 0 0 1.061-1.06l-3.057-3.057A5.5 5.5 0 0 0 9 3.5ZM5 9a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function SkillLevel({ level }) {
  const segments = 5
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Expertise level ${level} out of ${segments}`}
    >
      {Array.from({ length: segments }).map((_, i) => {
        const filled = i < level
        return (
          <span
            key={i}
            className={
              'h-2.5 w-5 rounded-full ring-1 ring-zinc-900/10 dark:ring-white/10 ' +
              (filled
                ? 'bg-red-500/90 dark:bg-red-400/90'
                : 'bg-zinc-200 dark:bg-zinc-700/60')
            }
          />
        )
      })}
    </div>
  )
}

function SkillsTable({ items }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((s) => s.name.toLowerCase().includes(q))
  }, [items, query])

  return (
    <div>
      {/* Search */}
      <div className="mb-6">
        <div className="relative w-full">
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills"
            className="w-full rounded-md border border-zinc-200 bg-white py-2 pr-3 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none dark:border-white/10 dark:bg-black/20 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-black/20">
        <div className="max-h-[28rem] min-h-[28rem] overflow-auto">
          <table className="min-w-full table-fixed text-left">
            <colgroup>
              <col className="w-1/6" />
              <col className="w-1/2" />
              <col className="w-1/3" />
              <col className="w-1/6" />
            </colgroup>
            <thead className="sticky top-0 z-10 bg-zinc-50 dark:bg-gray-900/60">
              <tr>
                <th scope="col" className="py-3.5 pr-3 pl-4 sm:pl-6">
                  <span className="sr-only">Spacer</span>
                </th>
                <th
                  scope="col"
                  className="py-3.5 pr-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  Skill
                </th>
                <th
                  scope="col"
                  className="py-3.5 pr-4 text-sm font-semibold text-zinc-900 sm:pr-6 dark:text-zinc-100"
                >
                  Expertise
                </th>
                <th scope="col" className="py-3.5 pr-4 sm:pr-6">
                  <span className="sr-only">Spacer</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 bg-white dark:divide-white/10 dark:bg-transparent">
              {filtered.map((skill) => (
                <tr key={skill.name}>
                  <td className="py-4 pr-3 pl-4 sm:pl-6" />
                  <td className="py-4 pr-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    <span className="block w-full truncate">{skill.name}</span>
                  </td>
                  <td className="py-4 pr-4 text-sm text-zinc-600 sm:pr-6 dark:text-zinc-200">
                    <SkillLevel level={skill.level} />
                  </td>
                  <td className="py-4 pr-4 sm:pr-6" />
                </tr>
              ))}

              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400"
                  >
                    No skills match “{query.trim()}”.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <SimpleLayout
      title="Learning Journey"
      intro="A summary of where I’ve studied, what I’ve earned, and what I’m currently learning. I love coding, and I’m always experimenting with new tools and approaches to build better, faster, and cleaner solutions. For me, the education journey never ends."
    >
      <div className="space-y-16">
        <PageSection
          title="Education"
          description="Formal education that built my foundation in software development."
        >
          <ToolsSection title="Seneca Polytechnic">
            <Tool
              title="Honours Bachelor of Software Development"
              meta="Sep 2019 to Dec 2021 | GPA 3.6/4.0"
            >
              Diploma to Degree Scholarship (2019).
            </Tool>
            <Tool
              title="Computer Programming and Analysis Diploma"
              meta="Sep 2016 to Aug 2019 | GPA 3.7/4.0"
            >
              President’s Honour List (2017).
            </Tool>
          </ToolsSection>
        </PageSection>

        <PageSection
          title="Certificates"
          description="Industry credentials that validate my knowledge across platforms and tools."
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {certificates.map((c) => (
              <div key={c.id} className="aspect-square">
                <CertificateCard
                  title={c.title}
                  href={c.href}
                  badge={c.badge}
                />
              </div>
            ))}
          </div>
        </PageSection>

        <PageSection
          title="Skills"
          description="My technical toolkit, grouped by domain and the technologies I use most."
        >
          <SkillsTable items={skills} />
        </PageSection>

        <PageSection
          title="Courses"
          description="Ongoing and completed coursework that keeps my learning momentum strong."
        >
          <CoursesCard items={courses} />
        </PageSection>
      </div>
    </SimpleLayout>
  )
}
