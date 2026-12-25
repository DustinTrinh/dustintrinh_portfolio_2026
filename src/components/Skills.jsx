import { SkillPile } from '@/components/SkillPile'
import { skills } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" className="band">
      <h2 className="title">Skills</h2>
      <p className="mt-4 text-lg">Python is the language I reach for first.</p>
      <div className="piles">
        {skills.map((group) => (
          <SkillPile key={group.label} {...group} />
        ))}
      </div>
    </section>
  )
}
