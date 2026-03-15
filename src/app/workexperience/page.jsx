import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'
import Image from 'next/image'
import logoAirbnb from '@/images/logos/airbnb.svg'
import CIBCLogo from '@/images/logos/CIBCLogo.svg'
import CGILogo from '@/images/logos/CGILogo.svg'
import placeholder_logo from '@/images/logos/placeholder_logo.svg'
import dawns from '@/images/logos/dawns.svg'

function WorkExpSection({ children, logo, title, ...props }) {
  return (
    <section className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
      <div className="flex items-start gap-16">
        {logo && <div className="flex-shrink-0">{logo}</div>}
        <div className="flex-1">
          <h2 className="mb-8 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            {title}
          </h2>
          <div className="space-y-16">{children}</div>
        </div>
      </div>
    </section>
  )
}

function Appearance({ title, description, event, achievements }) {
  return (
    <Card as="article">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Eyebrow decorate>{event}</Card.Eyebrow>
      <Card.Description>{description}</Card.Description>
      <ul className="mt-6 list-inside list-disc space-y-2">
        {achievements &&
          achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
      </ul>
    </Card>
  )
}

export const metadata = {
  title: 'WorkExperience',
  description:
    'I’ve spoken at events all around the world and been interviewed for many podcasts.',
}

export default function WorkExperience() {
  return (
    <SimpleLayout
      title="Continuous learning through exploration, collaboration, and curiosity"
      intro="I learn the most by working closely with teammates, staying curious, and improving how things are done. I am always looking for ways to optimize, explore new ideas, and step outside my comfort zone to deliver stronger outcomes."
    >
      <div className="space-y-20">
        <WorkExpSection
          title=""
          logo={
            <Image
              src={CIBCLogo}
              alt="CIBC"
              className="h-30 w-30"
              unoptimized
            />
          }
        >
          <Appearance
            title="Senior Back End Developer"
            description="Build and run automated batch workflows using Informatica, SQL Developer, and AutoSys to keep test environments and data pipelines reliable."
            event="JANUARY 2026 - PRESENT"
            achievements={[
              'Kept UAT/test data current for project testing, maintaining 90–95% data freshness.',
              'Refactored legacy batch scripts and SQL to streamline workflows and reduce manual effort.',
              'Delivered month-end customer statements and addendum letters through automated batch generation.',
              'Ran and validated UAT batch jobs to support testing and release readiness.',
            ]}
          />
          <Appearance
            title="Application Developer"
            description="Build and run automated batch workflows using Informatica, SQL Developer, and AutoSys to keep test environments and data pipelines reliable."
            event="JANUARY 2022 - DECEMBER 2025"
            achievements={[
              'Improved project performance using PL/SQL, Bash, and Python across multiple batch workflows.',
              'Built Python and Bash automation that increased job efficiency by up to 60%.',
              'Wrote PL/SQL procedures and functions to support database applications.',
              'Maintained and updated UAT/testing environments and databases.',
              'Troubleshot, debugged, and fixed failed jobs to support multiple projects.',
            ]}
          />
        </WorkExpSection>
        <WorkExpSection
          title=""
          logo={
            <Image src={CGILogo} alt="CGI" className="h-30 w-30" unoptimized />
          }
        >
          <Appearance
            title="Java Developer Co-op"
            description="Contributed to enterprise Java applications by building and maintaining features, fixing bugs, and supporting integration with back-end services."
            event="JANUARY 2021 - AUGUST 2021"
            achievements={[
              'Developed and enhanced Java components and APIs, following team coding standards and review feedback.',
              'Investigated and fixed defects across application layers to improve stability and release readiness.',
              'Collaborated in an Agile team, providing updates, documenting changes, and supporting testing and deployments.',
            ]}
          />
        </WorkExpSection>
        <WorkExpSection
          title=""
          logo={
            <Image
              src={CIBCLogo}
              alt="CIBC"
              className="h-30 w-30"
              unoptimized
            />
          }
        >
          <Appearance
            title="Application Developer Co-op"
            description="Supported digital product teams by testing UI issues across web, Android, and iOS, maintaining CMS content keys, and updating web pages using XHTML, CSS, and JavaScript."
            event="SEPTEMBER 2018 - APRIL 2019"
            achievements={[
              'Collaborated with team members to meet daily demands and support multiple projects.',
              'Tested and reported UI bugs and efficiency issues across web, Android, and iOS applications.',
              'Created, updated, and uploaded CMS keys based on Copy Deck requirements.',
              'Fixed, updated, and maintained web pages using XHTML, CSS, and JavaScript.',
            ]}
          />
        </WorkExpSection>
        <WorkExpSection
          title="Dawns Technology"
          logo={
            <Image
              src={dawns}
              alt="Dawns Technology"
              className="h-30 w-30"
              unoptimized
            />
          }
        >
          <Appearance
            title="	Independent iOS & Web Developer"
            description="Independent iOS & Web development alongside my full-time role, focused on shipping and iterating real products."
            event="MARCH 2022 - PRESENT"
            achievements={[
              'Shipped CertiQuizzler, an iOS certification quiz app published on the App Store.',
              'Built the app using SwiftUI and Firebase, covering core flows from onboarding to quiz sessions and results.',
              'Maintained the app post-launch by fixing bugs, refining UX, and improving performance based on feedback.',
            ]}
          />
        </WorkExpSection>
      </div>
    </SimpleLayout>
  )
}
