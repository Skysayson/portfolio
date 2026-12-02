import Navbar from './components/layout/Navbar'
import Marquee from './components/layout/Marquee'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import About from './components/sections/About'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Marquee />
        <Contact />
      </main>
    </div>
  )
}
