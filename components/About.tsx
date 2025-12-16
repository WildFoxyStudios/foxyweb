import Image from 'next/image'
import { Code, Rocket, Heart, Target } from 'lucide-react'

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-fox-orange/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/Logo side */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-fox-orange/20 to-fox-accent/10 rounded-3xl" />
              <div className="absolute inset-4 glass rounded-2xl flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <Image
                    src="/logo_fox_image.PNG"
                    alt="WildFoxy Studios"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 p-4 glass rounded-2xl animate-float">
                <Code className="w-8 h-8 text-fox-orange" />
              </div>
              <div className="absolute -bottom-4 -left-4 p-4 glass rounded-2xl animate-float" style={{ animationDelay: '2s' }}>
                <Rocket className="w-8 h-8 text-fox-accent" />
              </div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Sobre <span className="gradient-text">Nosotros</span>
            </h2>
            
            <p className="text-gray-400 mb-6">
              WildFoxy Studios es un estudio independiente de desarrollo de aplicaciones móviles 
              enfocado en crear herramientas útiles y accesibles para todos los usuarios de Android.
            </p>
            
            <p className="text-gray-400 mb-8">
              Nuestra misión es desarrollar aplicaciones que resuelvan problemas reales del día a día, 
              con un enfoque en la experiencia del usuario, el rendimiento y la privacidad. 
              Creemos que la tecnología debe ser simple, potente y accesible.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-fox-orange/20 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-fox-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Enfocados en el Usuario</h4>
                  <p className="text-sm text-gray-400">Cada decisión se toma pensando en ti.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-fox-orange/20 flex items-center justify-center flex-shrink-0">
                  <Code className="w-5 h-5 text-fox-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Código de Calidad</h4>
                  <p className="text-sm text-gray-400">Apps optimizadas y eficientes.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-fox-orange/20 flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-5 h-5 text-fox-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Innovación Constante</h4>
                  <p className="text-sm text-gray-400">Siempre mejorando y añadiendo funciones.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-fox-orange/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-fox-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Pasión por lo que Hacemos</h4>
                  <p className="text-sm text-gray-400">Desarrollamos con amor y dedicación.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
