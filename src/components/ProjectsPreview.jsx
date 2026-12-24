import Link from 'next/link'

import { NightStreet } from '@/components/NightStreet'
import { ProjectCards } from '@/components/ProjectCards'
import { projects } from '@/data/projects'
import { night } from '@/data/site'

export function ProjectsPreview() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="overflow-x-clip bg-night text-shell"
    >
      <NightStreet title={night.title}>{night.intro}</NightStreet>
      <ProjectCards />
      <div className="wide pt-10 pb-16 md:pb-28">
        <Link className="button lit" href="/projects">
          See all {projects.length} projects
        </Link>
      </div>
    </section>
  )
}
