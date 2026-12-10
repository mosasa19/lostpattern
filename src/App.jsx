import { useReveal } from './hooks/useReveal'
import BackgroundFX from './components/BackgroundFX'
import Nav from './components/Nav'
import Hero from './components/Hero'
import BookShowcase from './components/BookShowcase'
import Inside from './components/Inside'
import Author from './components/Author'
import Order from './components/Order'
import Footer from './components/Footer'

export default function App() {
  useReveal()

  return (
    <div className="relative min-h-screen">
      <BackgroundFX />
      <Nav />
      <main>
        <Hero />
        <div className="shell">
          <div className="hairline" />
        </div>
        <BookShowcase />
        <Inside />
        <Author />
        <Order />
      </main>
      <Footer />
    </div>
  )
}
