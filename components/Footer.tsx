import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { navigation, siteCopy } from '@/lib/site-copy'

export default function Footer({ locale }: { locale: Locale }) {
  const currentYear = new Date().getFullYear()
  const copy = siteCopy[locale]

  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                  <Image
                    src="/logo_fox_image.png"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold gradient-text">WildFoxy Studios</span>
            </Link>
            <p className="text-gray-400 text-sm">
              {copy.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">{copy.navigation}</h4>
            <ul className="space-y-2">
              {navigation.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                    {copy[label]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Apps */}
          <div>
            <h4 className="font-semibold text-white mb-4">{copy.ourApps}</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.wildfoxy.downloader"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-fox-orange transition-colors text-sm"
                >
                  Foxy Downloader
                </a>
              </li>
              <li>
                <span className="text-gray-500 text-sm">{copy.comingSoon}</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">{copy.legal}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  {copy.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  {copy.terms}
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  {copy.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} WildFoxy Studios. {copy.rights}
          </p>
          <p className="text-gray-400 text-sm">{copy.madeInItaly}</p>
        </div>
      </div>
    </footer>
  )
}
