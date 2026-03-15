import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import portraitImage1 from '@/images/portrait1.png'
import portraitImage2 from '@/images/portrait2.png'

import avatar from '@/images/avatar.jpg'

function SocialLink({ className, href, children, icon: Icon }) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-red-500 dark:text-zinc-200 dark:hover:text-red-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-red-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata = {
  title: 'About',
  description:
    "I'm Dustin Trinh, a software developer in Toronto focused on iOS and building reliable systems.",
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <div className="relative">
              {/* Bottom image (replace src later with your second image) */}
              <Image
                src={avatar}
                alt=""
                sizes="(min-width: 1024px) 32rem, 20rem"
                className="relative z-20 aspect-square rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
              />

              {/* Top image overlaps the bottom by ~20% */}
              <Image
                src={portraitImage1}
                alt=""
                sizes="(min-width: 1024px) 32rem, 20rem"
                className="relative z-10 -mt-[20%] aspect-square rotate-6 rounded-2xl bg-zinc-100 object-cover shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10"
              />
            </div>
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Hi, I’m Dustin Trinh. I’m a builder across iOS, web, and AI, always
            learning and shipping.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              I’m a Toronto-based software developer currently working at CIBC,
              where I support and enhance large-scale systems through database
              development and automation. Most days, that means writing PL/SQL,
              Bash, and Python to improve performance, keep environments
              healthy, and unblock teams when jobs fail.
            </p>
            <p>
              I’m a technology generalist by choice: I build iOS apps, web apps,
              and practical AI-powered tools. I enjoy learning new concepts
              quickly and turning them into clean, reliable features, whether
              that’s a SwiftUI screen, a React workflow, or an automation that
              saves a team hours.
            </p>
            <p>
              One project I’m proud of is CertiQuizzler, an iOS app published on
              the App Store for practicing professional certification exams. I
              designed it to work both online and offline, with downloadable
              quizzes and a feedback loop that helps improve content over time.
            </p>
            <p>
              Outside of work, I stay sharp by continuously building and
              experimenting. I rotate between iOS, web, and AI topics, ship
              small projects to validate ideas, and keep improving my
              fundamentals in architecture, data, and performance.
            </p>
            <p>
              If you’re looking for someone who combines product thinking with a
              strong engineering foundation, I’d love to connect.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink
              href="https://github.com/DustinTrinh"
              icon={GitHubIcon}
              className="mt-4"
            >
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/dustin-trinh-263ba5140/"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:dustintrinh98@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              dustintrinh98@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
