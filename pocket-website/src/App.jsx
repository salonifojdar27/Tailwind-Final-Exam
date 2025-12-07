import React from 'react'
import Navbar from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import Portfolio from './Components/Portfolio'
import TipsSection from './Components/TipsSection'
import Pricing from './Components/Pricing'
import FAQSection from './Components/FAQSection'
import Footer from "./Components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Portfolio />
      <TipsSection />
      <Pricing />
      <FAQSection />
      <Footer/>
    </>
  )
}

export default App
