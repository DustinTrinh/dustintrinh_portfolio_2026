import Image from 'next/image'

import { site } from '@/data/site'
import art from '@/images/art/mail.webp'

export function Footer() {
  const links = [
    ['Call', site.phone.href, site.phone.label],
    ['LinkedIn', site.linkedin, 'dustin-trinh'],
    ['GitHub', site.github, 'DustinTrinh'],
    ['Resume', site.resume, 'PDF, 1 page'],
  ]
  return (
    <footer id="contact" className="band bg-night text-cream">
      <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="title">Say hello</h2>
          <a
            className="link mt-6 inline-flex min-h-11 items-center text-[clamp(1.25rem,2.6vw,2rem)] break-words"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-4">
            {links.map(([name, href, label]) => (
              <li key={name}>
                <span className="block text-base text-pink">{name}</span>
                <a
                  className="link inline-flex min-h-11 items-center text-lg"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src={art}
          alt=""
          sizes="(min-width: 1024px) 32rem, 90vw"
          className="w-full max-w-72 md:max-w-md lg:max-w-none"
        />
      </div>
    </footer>
  )
}
