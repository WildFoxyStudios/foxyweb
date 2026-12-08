/** @type {import('next').NextConfig} */
const RELEASE = 'https://github.com/WildFoxyStudios/foxyweb/releases/download/downloads'
const INSTALLERS = ['astra.apk', 'dr.abuse.apk', 'fox_music.apk', 'fox_music.exe', 'wild_vpn.apk']

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'play-lh.googleusercontent.com',
      },
    ],
  },
  // Old links to /<file>.apk keep working after the installers moved to GitHub Releases.
  async redirects() {
    return INSTALLERS.map((file) => ({ source: `/${file}`, destination: `${RELEASE}/${file}`, permanent: false }))
  },
}

module.exports = nextConfig
