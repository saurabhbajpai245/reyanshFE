
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Pages/About'
import Services from './Pages/Services'
import Projects from './Pages/Projects'
import WhyChooseUs from './Pages/WhyChooseUs'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import ConstructionGallery from './Components/ConstructionGallery'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <ConstructionGallery />
        <Services />
        <Projects />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
