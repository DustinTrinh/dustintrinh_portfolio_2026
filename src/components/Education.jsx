import Image from 'next/image'
import Link from 'next/link'

import courses from '@/data/courses'
import { certificate, education } from '@/data/education'
import badge from '@/images/Azure_badge.png'
import art from '@/images/art/grad.webp'

export function Education() {
  return (
    <section id="education" className="band bg-shell">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="title">Education</h2>
          <Image
            src={art}
            alt=""
            sizes="24rem"
            className="mt-6 w-full max-w-44 lg:max-w-sm"
          />
        </div>
        <div>
          {education.map((e) => (
            <article
              key={e.program}
              className="grid gap-x-10 gap-y-4 border-b-2 border-ink/15 py-7 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[1fr_auto]"
            >
              <div>
                <h3 className="text-2xl leading-tight">{e.program}</h3>
                <p className="mt-1 text-soft">{e.school}</p>
                <p className="text-soft">{e.dates}</p>
                <p className="mt-4 font-bold">{e.award}</p>
                <p>{e.project}</p>
              </div>
              <p className="leading-none sm:text-right">
                <span className="text-5xl font-extrabold tracking-tight">
                  {e.gpa}
                </span>
                <span className="mt-1 block text-soft">GPA out of 4.0</span>
              </p>
            </article>
          ))}
        </div>
      </div>
      {/* Two different things, so two different cards: one came from an exam, the other is what
          I study by myself. */}
      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-7">
        <div className="flex flex-col rounded-3xl bg-cream p-6 sm:p-9">
          <h3 className="text-3xl leading-tight">Professional certificate</h3>
          <p className="mt-2 text-soft">Earned by passing an official exam.</p>
          <div className="mt-7 flex items-center gap-5 sm:gap-6">
            <Image src={badge} alt="" className="w-20 flex-none sm:w-28" />
            <div>
              <h4 className="text-xl leading-tight font-bold">
                {certificate.name}
              </h4>
              <p className="mt-1 text-soft">
                {certificate.code}, {certificate.date}
              </p>
            </div>
          </div>
          <div className="mt-auto pt-7">
            <a className="button" href={certificate.href}>
              Verify on Credly
            </a>
          </div>
        </div>
        <div className="flex flex-col rounded-3xl bg-night p-6 text-shell sm:p-9">
          <h3 className="text-3xl leading-tight text-cream">My own study</h3>
          <p className="mt-2">Online courses I take to keep learning.</p>
          <div className="mt-7 flex items-center gap-5 sm:gap-6">
            <p className="flex-none text-7xl leading-none font-extrabold tracking-tight text-butter sm:text-8xl">
              {courses.length}
            </p>
            <div>
              <p className="text-xl leading-tight font-bold text-cream">
                courses so far
              </p>
              <p className="mt-1">In Python, data, Databricks, Java and AI.</p>
            </div>
          </div>
          <div className="mt-auto pt-7">
            <Link className="button lit" href="/courses">
              See all courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
