import Nav from './components/Nav'
import Hero from './components/Hero'
import FeaturedMenu from './components/FeaturedMenu'
import HoursLocation from './components/HoursLocation'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-base text-ink">
      <Nav />
      <Hero />
      <FeaturedMenu />
      <HoursLocation />
      <Gallery />
      <Footer />
    </div>
  )
}
