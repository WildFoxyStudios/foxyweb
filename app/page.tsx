import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Apps from '@/components/Apps'
import Features from '@/components/Features'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Apps />
      <Features />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
