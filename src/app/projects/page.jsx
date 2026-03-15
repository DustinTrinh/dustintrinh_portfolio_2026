'use client'

import { useId, useMemo, useState } from 'react'
import Image from 'next/image'

import { SimpleLayout } from '@/components/SimpleLayout'
import projects from '@/data/projects'

function LinkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-700/40 dark:text-zinc-200">
      {children}
    </span>
  )
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
      {children}
    </h3>
  )
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-200">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function ProjectCard({ project, isOpen, onToggle }) {
  const detailsId = useId()

  return (
    <li>
      <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-black/20">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-zinc-50 ring-1 ring-zinc-200 dark:bg-white/5 dark:ring-white/10">
              <Image
                src={project.logo}
                alt=""
                className="h-8 w-8"
                unoptimized
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {project.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-200">
                {project.tagline}
              </p>

              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-200">
                {project.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-300">
                <LinkIcon className="h-5 w-5 flex-none" />
                <a
                  href={project.link.href}
                  className="truncate hover:text-red-600 dark:hover:text-red-400"
                  target={
                    project.link.href.startsWith('http') ? '_blank' : undefined
                  }
                  rel={
                    project.link.href.startsWith('http')
                      ? 'noreferrer'
                      : undefined
                  }
                >
                  {project.link.label}
                </a>
              </div>

              <div className="mt-6">
                <div
                  id={detailsId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-6">
                      <div>
                        <SectionTitle>Why I built it</SectionTitle>
                        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">
                          {project.details.why}
                        </p>
                      </div>

                      <div>
                        <SectionTitle>What it does</SectionTitle>
                        <Bullets items={project.details.functionality} />
                      </div>

                      <div>
                        <SectionTitle>Notable highlights</SectionTitle>
                        <Bullets items={project.details.highlights} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-50 px-4 py-4 sm:px-6 dark:bg-black/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isOpen}
              aria-controls={detailsId}
              className="inline-flex flex-none items-center rounded-md px-2.5 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-red-600 hover:text-white focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none dark:text-zinc-200 dark:hover:bg-red-500 dark:hover:text-white dark:focus-visible:ring-offset-zinc-900"
            >
              {isOpen ? 'Show less' : 'Show more'}
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Projects() {
  const [openId, setOpenId] = useState(null)

  const ordered = useMemo(() => projects, [])

  return (
    <SimpleLayout
      title="Projects"
      intro="A selection of things I’ve built across web, iOS, and backend. Open a project to see the reasoning, tech stack, and key functionality."
    >
      <ul role="list" className="mx-auto max-w-3xl space-y-6">
        {ordered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isOpen={openId === project.id}
            onToggle={() =>
              setOpenId((prev) => (prev === project.id ? null : project.id))
            }
          />
        ))}
      </ul>
    </SimpleLayout>
  )
}
