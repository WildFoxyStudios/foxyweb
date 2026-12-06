import Image from 'next/image'
import { Code, Rocket, Heart, Target } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { aboutCopy } from './home-copy'

const valueIcons = [Target, Code, Rocket, Heart]

export default function About({ locale }: { locale: Locale }) {
  const copy = aboutCopy[locale]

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
                    src="/logo_fox_image.png"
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
              {copy.title[0]} <span className="gradient-text">{copy.title[1]}</span>
            </h2>
            
            <p className="text-gray-400 mb-6">
              {copy.introduction}
            </p>
            
            <p className="text-gray-400 mb-8">
              {copy.mission}
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-6">
              {copy.values.map(([title, description], index) => {
                const Icon = valueIcons[index]
                return (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-fox-orange/20 flex items-center justify-center flex-shrink-0">
                      <Icon aria-hidden="true" className="w-5 h-5 text-fox-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{title}</h3>
                      <p className="text-sm text-gray-400">{description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
