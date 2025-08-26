import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
// import Features from './components/Features'
import AboutUs from './components/AboutUs'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import LegalPage from './pages/LegalPage'

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      {/* <Features /> */}
      <Pricing />
      <AboutUs />
      <ContactForm />
      <Testimonials />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/legal/:page" element={<LegalPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
