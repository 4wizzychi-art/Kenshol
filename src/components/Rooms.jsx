import React from 'react'
import deluxe1 from '../images/deluxe-1.png'
import deluxe2 from '../images/deluxe-2.png'
import deluxe3 from '../images/deluxe-3.png'


const Rooms = () => {
  return (
    <div  className='container mx-auto px-4 py-8 flex flex-col gap-4'>
<h1 className='font-bold text-3xl'>Rooms & Suites</h1>
<div className='flex md:flex-row
flex-col
justify-between
gap-6'>
   
  <div className='flex flex-col gap-2'>
   
    <p>Each room is crafted with comfort and craft in mind. Select a room<br /> to see photos, amenities and booking terms.</p>
  </div>

<div className='text-black flex md:flex-row flex-col items-start md:items-center gap-3'>
  <p className='font-bold'>Filters:</p>
  <p className='bg-[#949292] rounded-2xl h-fit px-3 py-2 items-center'>Free cancellation</p>
  <p className='bg-[#949292] rounded-2xl h-fit px-3 py-2 items-center'>Breakfast</p>
  <p className='bg-[#949292] rounded-2xl h-fit px-3 py-2 items-center'>Non-smoking</p>
</div>

</div>


<div className='grid grid-cols-12 gap-5'>

<div className='md:col-span-4 col-span-12 px-8 pt-5 pb-8 bg-white rounded-2xl items-center'>
<img className='w-fit ' src={deluxe1} alt="" />
<p className='font-bold mt-6'>Deluxe</p>
<div className='flex justify-between mt-5'>
  <p className='text-[#949292]'>1 King • 32 m²</p>
  <p className='font-bold '>₦40,000/night</p>
</div>
<p className='mt-5'>City-facing room with premium linens, rainfall shower and ergonomic workspace. Complimentary Wi‑Fi and minibar.</p>

    <div className='flex gap-5 mt-5'>
      <button className='btn-primary'>
       Quick View
      </button>

       <button className='btn-secondary'>
   Select
      </button>
    </div>

    <div className='flex justify-between mt-5 items-center text-[#949292]'>
<ul className='w-19 '>
  <li>Free  Wi-Fi </li>
  <li className='mt-7'>Complimentary Breakfast & Beverage</li>
</ul>

<ul>
  <li className='mb-25'>In-room safe</li>
  <li className='mt-7'>In-room safe</li>
</ul>

    </div>

</div>

<div className='md:col-span-4 col-span-12 px-8 pt-5 pb-8 bg-white rounded-2xl items-center '>
<img className='w-fit ' src={deluxe2} alt="" />
<p className='font-bold mt-6'>Mini Deluxe</p>
<div className='flex justify-between mt-11'>
  <p className='text-[#949292]'>1 King • 58 m²</p>
  <p className='font-bold '>₦30,000/night</p>
</div>
<p className='mt-5'>Suite with separate living area, curated minibar, and priority check-in. Breakfast included.</p>

    <div className='flex gap-5 mt-5'>
      <button className='btn-primary'>
       Quick View
      </button>

       <button className='btn-secondary'>
   Select
      </button>
    </div>

    <div className='flex justify-between mt-16 items-center text-[#949292]'>
<ul className=' '>
  <li>Complimentary breakfast</li>
  <li className='mt-10'>Priority check-in</li>
</ul>

<ul>
  <li className='mb-10'>In-suite seating area</li>
  <li className='mt-7'>Minibar</li>
</ul>

    </div>

</div>

<div className='md:col-span-4 col-span-12 px-8 pt-5 pb-8 bg-white rounded-2xl items-center'>
<img className='w-fit ' src={deluxe1} alt="" />
<p className='font-bold mt-6'>Deluxe</p>
<div className='flex justify-between mt-5'>
  <p className='text-[#949292]'>2 singles • 28 m²</p>
  <p className='font-bold '>₦40,000/night</p>
</div>
<p className='mt-5'>Enjoy a city-view room featuring luxury linens, a rainfall shower, and an ergonomic workspace. Includes complimentary Wi‑Fi.</p>

    <div className='flex gap-5 mt-5'>
      <button className='btn-primary'>
       Quick View
      </button>

       <button className='btn-secondary'>
   Select
      </button>
    </div>

    <div className='flex justify-between mt-5 items-center text-[#949292]'>
<ul className='w-19 '>
  <li>Free  Wi-Fi </li>
  <li className='mt-7'>Complimentary Breakfast & Beverage</li>
</ul>

<ul>
  <li className='mb-25'>In-room safe</li>
  <li className='mt-7'>In-room safe</li>
</ul>

    </div>

</div>

</div>

    </div>
  )
}

export default Rooms