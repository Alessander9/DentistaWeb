import Hero from '../components/Hero'
import WhyVitaldent from '../components/WhyVitaldent'
import Services from '../components/Services'
import Team from '../components/Team'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <div className="home">
      <Hero />
      <WhyVitaldent />
      <Services />
      <Team />
      <Testimonials />
      <Faq />
      <Contact />
    </div>
  )
}
