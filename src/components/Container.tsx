import Hero from './Hero'
import About from './About'
import Feature from './Feature'
import Pricing from './Expertise'
import Work from './Work'
import Stat from './Stat'
import Service from './Service'
import Gallery from './Gallery'
import Faq from './Faq'
import Contact from './Contact'

const Container = () => {
  return (
    <>
     <Hero />
          <About />
          <Feature />
        
          <Pricing />
          {/* <CompanyProfile /> */}
          <Work />
          <Stat />
          <Service />
          {/* <Testimonial /> */}
            <Gallery />
          <Faq />
          {/* <Team /> */}
          <Contact />
    </>
  )
}

export default Container