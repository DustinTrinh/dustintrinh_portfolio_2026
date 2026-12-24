import Image from 'next/image'

import { facts } from '@/data/site'
import portrait from '@/images/avatar.jpg'
import desk from '@/images/portrait1.png'

export function About() {
  return (
    <section id="about" className="band">
      <div className="grid items-start gap-x-16 gap-y-8 md:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="title max-w-[16ch]">
            I build things at work, then go home and build more.
          </h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-lg md:mt-8">
            <p>
              I’m a senior back end developer at CIBC in Toronto. I write the
              Python, SQL and Bash behind scheduled data jobs that have to
              finish on time. When one breaks, I find out why and fix it.
            </p>
            <p>
              I’m a generalist by choice, and I’m always curious. After work I
              study AI, run agents on my own computer and build projects of my
              own. The one I’m proudest of is CertiQuizzler.
            </p>
          </div>
        </div>
        <Image
          src={portrait}
          alt="Dustin Trinh, in glasses and a black shirt"
          sizes="(min-width: 768px) 30rem, 12rem"
          className="order-first w-40 rounded-3xl md:order-none md:w-full"
        />
      </div>
      <div className="mt-10 grid items-center gap-x-16 md:mt-16 md:grid-cols-[1fr_1.5fr]">
        <Image
          src={desk}
          alt="Dustin coding at a desk with three screens"
          sizes="28rem"
          className="hidden aspect-[3/2] w-full rounded-3xl object-cover md:block"
        />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:gap-x-10 md:gap-y-7">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="text-base text-soft">{name}</dt>
              <dd className="text-lg leading-snug font-bold md:text-xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
