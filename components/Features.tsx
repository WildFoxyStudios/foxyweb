import { 
  Download, 
  Zap, 
  Shield, 
  Smartphone, 
  Headphones, 
  Globe,
  HardDrive,
  Play,
  Ban
} from 'lucide-react'

const features = [
  {
    icon: Download,
    title: 'Descarga HD/4K',
    description: 'Descarga vídeos en la máxima calidad disponible, desde resoluciones estándar hasta 4K.',
  },
  {
    icon: Headphones,
    title: 'Convertidor MP3',
    description: 'Extrae el audio de cualquier vídeo y conviértelo a MP3 o M4A de alta fidelidad.',
  },
  {
    icon: Globe,
    title: 'Navegador Integrado',
    description: 'Navega por tus sitios favoritos directamente desde la app con detección automática de vídeos.',
  },
  {
    icon: Ban,
    title: 'AdBlock Incluido',
    description: 'Elimina anuncios molestos y navega más rápido ahorrando datos móviles.',
  },
  {
    icon: Zap,
    title: 'Descargas Rápidas',
    description: 'Motor de descarga multihilo que acelera las velocidades varias veces más que lo normal.',
  },
  {
    icon: HardDrive,
    title: 'Soporte SD Card',
    description: 'Guarda tus archivos directamente en almacenamiento externo para liberar espacio.',
  },
  {
    icon: Play,
    title: 'Reproductor Integrado',
    description: 'Mira tus vídeos descargados sin salir de la app con controles gestuales.',
  },
  {
    icon: Shield,
    title: 'Seguro y Privado',
    description: 'No compartimos datos con terceros. Tu privacidad es nuestra prioridad.',
  },
]

export default function Features() {
  return (
    <section id="caracteristicas" className="relative py-24 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-fox-accent/5 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Características <span className="gradient-text">Destacadas</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Foxy Downloader está diseñado con las mejores características para ofrecerte una experiencia única.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-fox-orange/20 flex items-center justify-center mb-4 group-hover:bg-fox-orange/30 transition-colors">
                <feature.icon className="w-6 h-6 text-fox-orange" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 glass rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-fox-orange/10 to-fox-accent/10" />
          <div className="relative z-10">
            <Smartphone className="w-16 h-16 text-fox-orange mx-auto mb-6" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              ¿Listo para descargar <span className="gradient-text">Foxy</span>?
            </h3>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Únete a miles de usuarios satisfechos que ya disfrutan de la libertad de tener sus vídeos y música disponibles en cualquier momento.
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.wildfoxy.downloader"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex items-center gap-2 px-8 py-4 bg-fox-orange hover:bg-fox-accent text-white font-semibold rounded-xl transition-all duration-300"
            >
              <Download className="w-5 h-5" />
              Descargar Gratis
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
