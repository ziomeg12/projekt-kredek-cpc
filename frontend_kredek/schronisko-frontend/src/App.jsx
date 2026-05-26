import { useState } from 'react'
import './App.css'
import Navbar from './containers/navbar/Navbar.jsx'
import Hero from './containers/Hero/Hero.jsx'
import Rooms from './containers/Rooms/Rooms.jsx'
import About from './containers/About/About.jsx'
import Footer from './containers/Footer/Footer.jsx'
App();
function App() {

  return (
    <>
      <Navbar/>
      <Hero/>
      <Rooms/>
      <About/>
      <Footer/>
    </>
  )
}

export default App
