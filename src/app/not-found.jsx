import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="main" className="band under-bar min-h-[70svh] bg-sand">
      <h1 className="title">This page isn’t here</h1>
      <p className="mt-5 text-lg">
        It may have moved when the site was rebuilt.
      </p>
      <Link href="/" className="button solid mt-8">
        Go to the homepage
      </Link>
    </main>
  )
}
