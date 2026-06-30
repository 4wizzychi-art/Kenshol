import React from 'react'
import about1 from '../images/about1.png'
import about2 from '../images/about2.png'
import about3 from '../images/about3.png'
const Values = () => {
  return (
    <div className='mt-20'>
      <p className='font-bold text-2xl italic'>Our Values</p>
      <div className='grid grid-cols-12 gap-5 mt-4'>
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about1} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-65">
          <p className="font-bold text-lg">
         Design First
          </p>
          <p>
          Every corner of the hotel is intentionally crafted clean lines, warm textures, curated lighting, and spaces designed to evoke calm and inspiration.
          </p>
        </div>
      </div>
      
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about2} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-70">
          <p className="font-bold text-lg">
         Human Hospitality
          </p>
          <p>
           We believe hospitality is an emotion. Guests should feel seen, understood, and comfortably taken care of every step of their stay.
          </p>
        </div>
      </div>
      
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about3} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-70">
          <p className="font-bold text-lg">
          Cultural Connection
          </p>
          <p>
            Lagos has a soul. We weave local influences into our design, meals, experiences, and concierge recommendations.
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Values