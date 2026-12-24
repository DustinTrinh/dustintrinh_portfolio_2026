import Image from 'next/image'

/** The first band of a page that has no film. */
export function PageTop({ title, art, children }) {
  return (
    <header className="band under-bar bg-sand">
      <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="title">{title}</h1>
          <p className="mt-5 max-w-[44ch] text-lg">{children}</p>
        </div>
        <Image
          src={art}
          alt=""
          priority
          sizes="(min-width: 768px) 34rem, 90vw"
          className="max-h-56 w-auto rounded-3xl md:max-h-80 md:justify-self-end"
        />
      </div>
    </header>
  )
}
