import React from 'react'
import HeroSection from './sections/hero/HeroSection'
import Products from './sections/products/Products'
import ImageSection from './sections/TextAndImage/ImageSection'
import Text from './sections/TextAndImage/Text'
import Video from './sections/Video'
import Teams from './sections/teams/Teams'
import Footer from './sections/Footer'
import Header from './components/Header'

function App() {
  return (
    <>
      <HeroSection/>
      <Products/>
      <ImageSection/>
      <Text/>
      <Video/>
      <Teams/>
      <Footer/>
      
    </>
  )
}

export default App
