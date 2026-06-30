import React from 'react'
import Navbar from '../components/Navbar'
import bg from '../images/meeting-bg.png'
import board from '../images/board.png'
import salon from '../images/salon.png'
import terrace from '../images/terrace.png'
import Footer from '../components/Footer'

const Meeting = () => {
  return (
    <div className='bg-[#F0F7FF] '>
      <Navbar />
      <img className='object-cover w-full h-[40vh] md:h-[60vh] overflow-hidden' src={bg} alt="" />
<div className='container mx-auto md:px-10 px-4'>
        <div className='grid grid-cols-12 my-8'>
        <div className='flex flex-col md:col-span-6 col-span-12'>
          <p className='font-bold italic text-2xl mb-5'>Spaces That Adapt to Your Agenda</p>
          <p>At 1970 Hotel, meetings and events are curated experiences. From executive strategy sessions to elegant social gatherings, each space is designed to adapt seamlessly to your needs.</p>
        </div>
      </div>

      <div className='grid grid-cols-12  items-center gap-4 mt-6 bg-white px-4 py-6 mb-6 rounded-2xl'>
      <img className='md:col-span-8 col-span-12' src={board} alt="" />
      <div className='md:col-span-4 col-span-12'>
         <p className='font-bold italic text-2xl mb-10'>The Boardroom</p>
         <p>A refined, private setting designed for executive meetings, presentations, and confidential discussions.</p>
         <div className='grid grid-cols-12 mt-10 font-bold gap-5'>
<p className='md:col-span-4 col-span-6'>Up To<br /> 20 Guests</p>
<p className='md:col-span-4  col-span-6'>AV & Video<br /> Conferencing</p>
<p className='md:col-span-4  col-span-12'>Natural<br />Light </p>
         </div>
          <button className='btn-primary mt-10'>
Request Space
 </button>
      </div>
      </div>
</div>


<div className='bg-white  '>
<div className='container mx-auto md:px-10 px-4 py-6'>
<div className='grid grid-cols-12 items-center gap-4 mt-6 bg-[#F0F7FF] px-4 py-6 mb-6 rounded-2xl'>
      <div className='md:col-span-6 col-span-12'>
         <p className='font-bold italic text-2xl mb-10'>The Grand Salon</p>
         <p>An elegant multi‑purpose venue ideal for conferences,<br /> banquets, and formal receptions.</p>
         <div className='grid grid-cols-12 mt-10 font-bold md:gap-0 gap-3'>
<p className='md:col-span-4 col-span-6'>Up To<br /> 150 Guests</p>
<p className='md:col-span-4  col-span-6'>flexible<br /> Seating</p>
<p className='md:col-span-4  col-span-12'>Full event<br />Support </p>
         </div>
          <button className='btn-primary mt-10'>
Request Space
 </button>
      </div>
  <img className='md:col-span-6 col-span-12' src={salon} alt="" />
      </div>
</div>
</div>

<div className='bg-[#F0F7FF] '>
  <div className='container mx-auto md:px-10 px-4 py-6'>
      <div className='grid grid-cols-12  items-center gap-4 mt-6 bg-white px-4 py-6 mb-6 rounded-2xl'>
      <img className='md:col-span-8 col-span-12' src={terrace} alt="" />
      <div className='md:col-span-4 col-span-12'>
         <p className='font-bold italic text-2xl mb-10'>The Terrace</p>
         <p>An open‑air environment perfect for cocktail receptions, networking events, and relaxed celebrations.</p>
         <div className='grid grid-cols-12 mt-10 font-bold gap-5'>
<p className='md:col-span-4 col-span-6'>Outdoor <br /> Setting</p>
<p className='md:col-span-4  col-span-6'>Custom<br /> Layout</p>
<p className='md:col-span-4  col-span-12'>Evening<br />Ambience </p>
         </div>
          <button className='btn-primary mt-10'>
Request Space
 </button>
      </div>
      </div>
  </div>
</div>
<Footer />
    </div>
  )
}

export default Meeting