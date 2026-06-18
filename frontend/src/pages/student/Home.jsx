import Hero from '../../components/student/Hero.jsx'
import CoursesSection from '../../components/student/CoursesSection.jsx'
import TestimonialSec from '../../components/student/TestimonialSec.jsx'
import CallToAction from '../../components/student/CallToAction.jsx'
import Footer from '../../components/student/Footer.jsx'

const Home = () => {
  return (
    <div className='flex flex-col items-center text-center'>
      <Hero />
      <CoursesSection />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default Home