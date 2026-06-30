import React from 'react'
import bg from '../images/gallery-bg.png'
import start from '../images/gallery-start.png'
import gallery1 from '../images/gallery-1.png'
import gallery2 from '../images/gallery-2.png'
import gallery3 from '../images/gallery-3.png'
import gallery4 from '../images/gallery-4.png'
import gallery5 from '../images/gallery-5.png'
import gallery6 from '../images/gallery-6.png'
import gallery7 from '../images/gallery-7.png'
import gallery8 from '../images/gallery-8.png'
import gallery9 from '../images/gallery-9.png'
import play from '../images/gallery-play.png'
import Navbar from '../components/Navbar'
import GuestStories from '../components/GuestStories'
import Footer from '../components/Footer'

const photos = [
  { id: 1, src: gallery1 },
  { id: 2, src: gallery2 },
  { id: 3, src: gallery3 },
  { id: 4, src: gallery4 },
  { id: 5, src: gallery5 },
  { id: 6, src: gallery6 },
  { id: 7, src: gallery7 },
  { id: 8, src: gallery8 },
  { id: 9, src: gallery9 },
]

const GalleryPage = () => {
  return (
    <div className='bg-white'>
      <Navbar />
      <div className="">
        <img src={bg} alt="" className='object-cover w-full h-[40vh] md:h-[60vh] overflow-hidden mb-15'  />
      </div>
      <div className="container">
<img src={start} alt="" className=' mb-15 w-full h-[40vh] md:h-[60vh] overflow-hidden' />
        <div className="grid grid-cols-12 gap-4">
          
          {photos.map((photo) => (
            <div 
              key={photo.id} 
              className="col-span-12 md:col-span-4 "
            >
              <img 
                src={photo.src} 
                alt="" 
                className="" 
                loading="lazy"
              />
            </div>
          ))}

        </div>
<img className='my-15 w-full h-[40vh] md:h-[60vh] overflow-hidden' src={play} alt="" />
<GuestStories />
      </div>
      <Footer />

    </div>
  )
}

export default GalleryPage
