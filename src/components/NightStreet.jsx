import Image from 'next/image'

import wide from '@/images/art/night.webp'
import tall from '@/images/art/night-phone.webp'

/** The film's street after dark, with a title beside it. It fades into the dark band below.
    `eager` is for the top of a page, where it also leaves room for the bar. */
export function NightStreet({ title, as: Title = 'h2', eager, children }) {
  return (
    <div className="relative bg-night text-shell">
      <div
        className={`relative md:absolute md:inset-0 md:h-auto ${eager ? 'h-[29rem]' : 'h-96'}`}
      >
        <Image
          src={tall}
          alt=""
          fill
          sizes="100vw"
          loading={eager ? 'eager' : 'lazy'}
          className="object-cover object-bottom md:hidden"
        />
        <Image
          src={wide}
          alt=""
          fill
          sizes="100vw"
          loading={eager ? 'eager' : 'lazy'}
          className="hidden object-cover object-[72%_50%] md:block"
        />
        <div className="night-fade absolute inset-0" />
      </div>
      <div className="wide relative pt-1 md:flex md:h-[40rem] md:flex-col md:justify-center">
        <Title className="title max-w-[13ch] text-cream">{title}</Title>
        <p className="mt-4 max-w-[34ch] text-lg md:mt-5 md:text-xl">
          {children}
        </p>
      </div>
    </div>
  )
}
