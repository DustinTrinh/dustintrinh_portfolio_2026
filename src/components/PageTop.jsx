import Image from 'next/image'

/** The first band of a page that has no film. */
export function PageTop({ title, art, children }) {
  return (
    <header className="band under-bar bg-sand">
      <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[1fr_1.35fr]">
        <div>
          <h1 className="title">{title}</h1>
          <p className="mt-5 max-w-[44ch] text-lg">{children}</p>
        </div>
        <Image
          src={art}
          alt=""
          priority
          sizes="(min-width: 768px) 43rem, 90vw"
          className="w-full"
        />
      </div>
    </header>
  )
}
