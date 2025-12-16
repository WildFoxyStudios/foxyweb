import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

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
                  alt="WildFoxy Studios"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold gradient-text">WildFoxy Studios</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Desarrollando aplicaciones móviles innovadoras para Android.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#inicio" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="#apps" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Apps
                </Link>
              </li>
              <li>
                <Link href="#caracteristicas" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Características
                </Link>
              </li>
              <li>
                <Link href="#nosotros" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Apps */}
          <div>
            <h4 className="font-semibold text-white mb-4">Nuestras Apps</h4>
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
                <span className="text-gray-500 text-sm">Más apps próximamente...</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Términos de Uso
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="text-gray-400 hover:text-fox-orange transition-colors text-sm">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} WildFoxy Studios. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1 text-gray-400 text-sm">
            Hecho con <Heart className="w-4 h-4 text-fox-orange fill-fox-orange" /> en italia.
          </p>
        </div>
      </div>
    </footer>
  )
}
