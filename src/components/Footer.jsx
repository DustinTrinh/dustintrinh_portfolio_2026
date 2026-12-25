import Image from 'next/image'

import { site } from '@/data/site'
import github from '@/images/art/hello-github.webp'
import linkedin from '@/images/art/hello-linkedin.webp'
import mail from '@/images/art/hello-mail.webp'

export function Footer() {
  const links = [
    ['Call', site.phone.href, site.phone.label],
    ['LinkedIn', site.linkedin, 'dustin-trinh'],
    ['GitHub', site.github, 'DustinTrinh'],
    ['Resume', site.resume, 'PDF, 1 page'],
  ]
  const objects = [
    ['mail', `mailto:${site.email}`, mail],
    ['linkedin', site.linkedin, linkedin],
    ['github', site.github, github],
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
        {/* The same links as beside them, so screen readers and the Tab key skip these. */}
        <div className="hello" aria-hidden="true">
          {objects.map(([name, href, art]) => (
            <a key={name} className={name} href={href} tabIndex={-1}>
              <Image
                src={art}
                alt=""
                sizes="(min-width: 1024px) 20rem, 10rem"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
