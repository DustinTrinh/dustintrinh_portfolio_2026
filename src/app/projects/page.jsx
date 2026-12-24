import Image from 'next/image'

import { NightStreet } from '@/components/NightStreet'
import { Stack } from '@/components/Stack'
import { practice, projects } from '@/data/projects'

export const metadata = {
  title: 'Projects',
  description:
    'CertiQuizzler, a set of local AI agents, and the other projects Dustin Trinh has built after work, at school and at hackathons.',
}

function Project({ project, big, eager }) {
  const { name, dates, summary, points, helpers, stack, link } = project
  return (
    <article
      className={`project ${big ? 'big' : ''}`}
      style={{ background: project.color }}
    >
      <div className="flex flex-col items-start">
        <h2 className="text-[2rem] leading-none lg:text-[2.5rem]">{name}</h2>
        <p className="mt-3">{dates}</p>
        <p className="mt-4 text-lg leading-snug lg:text-xl">{summary}</p>
        {helpers && (
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {helpers.map((helper) => (
              <div key={helper.name}>
                <dt className="font-extrabold">{helper.name}</dt>
                <dd>{helper.text}</dd>
              </div>
            ))}
          </dl>
        )}
        {points && (
          <ul className="points mt-4">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <Stack items={stack} className="mt-6" />
        {link && (
          <a className="button solid mt-6" href={link.href}>
            {link.label}
          </a>
        )}
      </div>
      <Image
        src={project.art}
        alt={project.alt}
        sizes={
          big
            ? '(min-width: 1024px) 42rem, 90vw'
            : '(min-width: 768px) 34rem, 90vw'
        }
        loading={eager ? 'eager' : 'lazy'}
        className="card-art"
      />
    </article>
  )
}

export default function ProjectsPage() {
  return (
    <main id="main" className="bg-night text-shell">
      <NightStreet title="Projects" as="h1" eager>
        Things I’ve built after work, at school and at hackathons.
      </NightStreet>
      <div className="wide pt-8 pb-16 md:pt-12 md:pb-28">
        <div className="projects">
          {projects.map((project, i) => (
            <Project
              key={project.name}
              project={project}
              big={i < 2}
              eager={i === 0}
            />
          ))}
        </div>
        <h2 className="mt-16 text-3xl text-cream md:mt-24">
          Practice code on GitHub
        </h2>
        <ul className="mt-5 grid gap-x-14 md:grid-cols-2">
          {practice.map((repo) => (
            <li
              key={repo.name}
              className="flex flex-wrap items-center justify-between gap-x-6"
            >
              <a
                className="link inline-flex min-h-11 items-center"
                href={repo.link}
              >
                {repo.name}
              </a>
              <span>{repo.dates}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
