import React, { useState } from 'react'

import { Home } from '../src/Components/Home.jsx'
import { Everything } from '../src/Components/Everything.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Contact } from '../src/Components/Contact.jsx'
import { Items } from '../src/Components/Items.jsx'
import { About } from './Components/About.jsx'
import { Cart } from './Components/Cart.jsx'
import { Checkout } from './Components/Checkout.jsx'
import ScrollToTop from './Components/Scroll.jsx'

export const App = () => {







  return (
    <>
      <BrowserRouter>

        <ScrollToTop />


        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/home" element={<Home />} />

          <Route path='/contact' element={<Contact />} />

          <Route path='/everything' element={<Everything />} />

          <Route path="/product/:id" element={<Items />} />

          <Route path="/about" element={<About />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />
          


        </Routes >

      </BrowserRouter >
    </>
  )
}
