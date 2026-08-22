import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import ProductDetails from './components/Productdetails'
import Navbar from './components/Navbar'
import User from './components/User'
import State from './components/State'
import Form from './components/Form'
import Effect from './components/Effect'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/form" element={<Form />} />
        <Route path="/effect" element={<Effect />} />
        <Route path="/state" element={<State />} />
        <Route path="/user" element={<User name="soo" dept="aiml" />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </>
  )
}

export default App