/** @type {import('next').NextConfig} */
const nextConfig = {
  // Links to pages the old site had now open the matching section.
  async redirects() {
    return [
      ['/about', '/#about'],
      ['/workexperience', '/#experience'],
      ['/experience', '/#experience'],
      ['/education', '/#education'],
      ['/articles', '/#experience'],
      ['/articles/:slug*', '/#experience'],
      ['/uses', '/#skills'],
      ['/thank-you', '/#contact'],
      ['/feed.xml', '/'],
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }))
  },
}

export default nextConfig
