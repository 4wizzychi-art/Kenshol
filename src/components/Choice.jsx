import React from 'react'
import about1 from '../images/choice1.png'
import about2 from '../images/choice2.png'
import about3 from '../images/choice3.png'

const Choice = () => {
  return (
    <div className='mt-20'>
      <p className='font-bold text-2xl italic'>Why Guests Choose Us</p>
      <div className='grid grid-cols-12 gap-5 mt-4'>
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about1} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-65">
          <p className="font-bold text-lg">
        Prime Location
          </p>
          <p>
         Access the city with ease while enjoying peace, security, and a beautifully curated environment.
          </p>
        </div>
      </div>
      
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about2} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-70">
          <p className="font-bold text-lg">
         World‑Class Service
          </p>
          <p>
          Our team is trained to deliver warmth, precision, and excellence every single day.
          </p>
        </div>
      </div>
      
      <div className="col-span-12 md:col-span-4 relative">
        <img src={about3} alt="" className=" object-cover" />
      
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white md:w-90 w-70">
          <p className="font-bold text-lg">
        Refined Comfort
          </p>
          <p>
           From linens to lighting, every detail is calibrated for relaxation and calm.
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Choice