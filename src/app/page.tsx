import React from 'react'
import Hero from './components/HeroSection'
import Cards from './components/Cards'
import Works from './components/Works'
import Choose from './components/Choose'
import Form from './components/Form'
import Footer from './components/Footer'

const page = () => {
  return (
    <div>
        <Hero />
        <Cards />
        <Works />
        <Choose />
        <Form />
        <Footer />
    </div>
  )
}

export default page
