import { About } from '@/components/About'
import { Education } from '@/components/Education'
import { Experience } from '@/components/Experience'
import { Hero } from '@/components/Hero'
import { ProjectsPreview } from '@/components/ProjectsPreview'
import { Skills } from '@/components/Skills'

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Experience />
      <ProjectsPreview />
      <Skills />
      <About />
      <Education />
    </main>
  )
}
