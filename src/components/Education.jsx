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
              className="grid gap-x-10 gap-y-4 border-b-2 border-ink/15 py-7 first:pt-0 sm:grid-cols-[1fr_auto]"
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
          <article className="flex items-center gap-6 pt-8">
            <Image src={badge} alt="" className="w-24 flex-none sm:w-28" />
            <div>
              <h3 className="text-2xl leading-tight">{certificate.name}</h3>
              <p className="mt-1 text-soft">
                {certificate.code}, {certificate.date}
              </p>
              <a
                className="link mt-1 inline-flex min-h-11 items-center"
                href={certificate.href}
              >
                Verify on Credly
              </a>
            </div>
          </article>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-3xl bg-cream p-6 sm:p-8">
            <div>
              <h3 className="text-2xl leading-tight">
                {courses.length} courses so far
              </h3>
              <p className="mt-1">In Python, data, Databricks, Java and AI.</p>
            </div>
            <Link className="button" href="/courses">
              See all courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
