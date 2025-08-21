import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
// import Features from './components/Features'
import AboutUs from './components/AboutUs'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      {/* <Features /> */}
      <AboutUs />
      <Pricing />
            <ContactForm />
      <Testimonials />

      <Footer />
    </div>
  )
}

export default App
