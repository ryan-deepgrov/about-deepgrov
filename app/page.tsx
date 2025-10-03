import Hero from '@/components/Hero'
import About from '@/components/About'
import Product from '@/components/Product'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Product />
      <Footer />
    </main>
  )
}
