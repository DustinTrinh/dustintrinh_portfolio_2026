import { SkillPile } from '@/components/SkillPile'
import { skills } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" className="band overflow-x-clip bg-pink">
      <h2 className="title">Skills</h2>
      <p className="mt-4 text-lg">Python is the language I reach for first.</p>
      <div className="piles">
        {skills.map((group, i) => (
          <SkillPile key={group.label} {...group} shift={i * 2} />
        ))}
      </div>
    </section>
  )
}
