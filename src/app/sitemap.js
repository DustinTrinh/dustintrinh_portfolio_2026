import { site } from '@/data/site'

export default function sitemap() {
  return ['', '/projects', '/courses'].map((path) => ({ url: site.url + path }))
}
