import GridLines from '../components/ui/GridLines'
import Header from '../components/sections/Header'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import Stats from '../components/sections/Stats'
import Projects from '../components/sections/Projects'
import Process from '../components/sections/Process'
import Statement from '../components/sections/Statement'
import Team from '../components/sections/Team'
import Approach from '../components/sections/Approach'
import Testimonials from '../components/sections/Testimonials'
import Cta from '../components/sections/Cta'
import Blog from '../components/sections/Blog'
import Footer from '../components/sections/Footer'

export default function Home() {
  return (
    <div className="page" id="top">
      <title>Lebanon · Custom Home Builders & Design-Build</title>
      <Header />
      <main>
        <Hero />
        <div className="shell">
          <GridLines />
          <About />
          <Services />
          <Stats />
          <Projects />
          <Process />
        </div>
        <Statement />
        <Team />
        <div className="shell">
          <GridLines />
          <Approach />
          <Testimonials />
          <Cta />
          <Blog />
        </div>
      </main>
      <Footer />
    </div>
  )
}
