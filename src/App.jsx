import React from 'react'

import Homepage from './pages/Homepage'
import Gallery from './components/gallery'
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import Accomodation from './pages/Accomodation'
import Meeting from './pages/Meeting'
import GalleryPage from './pages/GalleryPage'
import Offers from './pages/Offers'
import About from './pages/About'
import Contact from './pages/Contact'

const App = () => {
  return (

<BrowserRouter>
  <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path='/accommodation' element={<Accomodation/>} />
        <Route path='/meeting' element={<Meeting />} />
        <Route path='/gallery' element={<GalleryPage />} />
        <Route path='/offers' element={<Offers />} />
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />} />      
        </Routes>
</BrowserRouter>

  )
}

export default App