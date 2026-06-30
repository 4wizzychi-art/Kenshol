import React from 'react'
import guest1 from '../images/guest-1.png'
import guest2 from '../images/guest-2.png'
import guest3 from '../images/guest-3.png'
import guest4 from '../images/guest-4.png'


const Guest = () => {
  return (
<div className='bg-white'>
      <div className='container mx-auto px-4 py-8 flex flex-col gap-4'>
<p className='font-bold text-2xl '>Why guests choose 1970</p>
<p>Thoughtful design, attentive service, and a location that connects you to Ondo’s best. We craft stays for comfort and local discovery.</p>

<div className='grid grid-cols-12 gap-5 mt-4'>
<div className="col-span-12 md:col-span-3 relative">
  <img src={guest1} alt="" className=" object-cover" />

  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white w-50">
    <p className="font-bold text-lg">
      Design-forward rooms
    </p>
    <p>
      Locally-sourced materials, curated artwork, and comfortable ergonomics for every guest.
    </p>
  </div>
</div>

<div className="col-span-12 md:col-span-3 relative">
  <img src={guest2} alt="" className=" object-cover" />

  <div className="absolute bottom-4 left-4 md:bottom-12 md:left-6 text-white w-50">
    <p className="font-bold text-lg">
   Chef-driven dining
    </p>
    <p>
     Seasonal menus, local flavors, and a tasting menu available on request.
    </p>
  </div>
</div>

<div className="col-span-12 md:col-span-3 relative">
  <img src={guest3} alt="" className=" object-cover" />

  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white w-50">
    <p className="font-bold text-lg">
    Wellness & spa
    </p>
    <p>
      Signature treatments, private massage suites, and yoga classes by reservation.
    </p>
  </div>
</div>

<div className="col-span-12 md:col-span-3 relative">
  <img src={guest4} alt="" className=" object-cover" />

  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white w-50">
    <p className="font-bold text-lg">
 Local experiences
    </p>
    <p>
Guided tours, cultural introductions, and bespoke itineraries curated by our team.    </p>
  </div>
</div>

</div>

    </div>
</div>
  )
}

export default Guest