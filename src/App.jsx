import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import AboutStats from './components/AboutStats'
import Services from './components/Services'
import Footer from './components/Footer'

const App = () => {
  return (
    <div id='app'>
      <Navbar/>
      <Hero/>
      <About/>
      <AboutStats/>
      <Services/>
      <Footer/>
    </div>
  )
}

export default App