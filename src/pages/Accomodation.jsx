import React from 'react'
import Navbar from '../components/Navbar'
import bg from '../images/accommodation-bg.png'
import deluxe1 from '../images/king-deluxe.png'
import deluxe2 from '../images/sea-deluxe.png'
import { IonIcon } from '@ionic/react'
import { people, peopleOutline } from 'ionicons/icons'
import Footer from '../components/Footer'

const Accomodation = () => {
  return (
    <div className=' bg-[#F0F7FF]'>
      <Navbar />
      <img src={bg} alt="" className='object-cover w-full h-[40vh] md:h-[60vh] overflow-hidden' />
<div className='container mx-auto md:px-10 px-4'>

<div className='my-8 flex flex-col gap-4'>

<div className='flex grid grid-cols-12 gap-5 justify-between'>
  <div className='md:col-span-8 col-span-12 flex flex-col gap-1'>
  <p className='md:text-lg text-md '>DELUXE COLLECTION</p>
  <p className='md:text-3xl font-bold text-md italic text-[#1376C8]'>Elysian Collection</p>
</div>

<p className='md:col-span-4 col-span-12'>A step deeper into indulgence. The Elysian Collection blends generous space, elegant finishes, and a sense of effortless sophistication.</p>
</div>

<div className='grid grid-cols-12 flex justify-between gap-4 mt-6 bg-white px-4 py-7 rounded-2xl'>
<img className='md:col-span-7 col-span-12' src={deluxe1} alt="" />
<div className='md:col-span-5 col-span-12'>
  <p className='font-bold text-md italic'>Elysian Deluxe King</p>
  <p className='mt-5'>Perfectly balanced between function and luxury, offering curated comfort for extended stays or elevated leisure.</p>
  <p className='text-sm md:text-[13px] mt-4'>55m²   King Bed   Sea View</p>

<div className='grid grid-cols-12 font-bold md:text-md text-sm gap-3 mt-5'>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>2+ Guests</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Free Wi-Fi</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Complimentary
Breakfast</p>
</div>

<div className='grid grid-cols-12 font-bold md:text-md text-sm gap-3 mt-5'>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Pool Access</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Air Conditioning</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>King-size Bed</p>
</div>
 <p className='font-bold text-md gap-3 mt-5'>Gym</p>
 <p className='mt-5 text-[#1376C8] font-semibold md:text-md text-sm'>From ₦40,000/night</p>
 <button className='btn-primary mt-6'>
Explore Room
 </button>
</div>
</div>

</div>

</div>

<div className='my-8 flex flex-col gap-4'>



<div className=' bg-white '>
  <div className='container mx-auto md:px-10 px-4 flex grid grid-cols-12 gap-5 mt-20 justify-between'>
  <div className='md:col-span-8 col-span-12 flex flex-col gap-1 '>
  <p className='md:text-lg text-md '>DELUXE COLLECTION</p>
  <p className='md:text-3xl font-bold text-md italic text-[#1376C8]'>Elysian Collection</p>
</div>

<p className='md:col-span-4 col-span-12'>A step deeper into indulgence. The Elysian Collection blends generous space, elegant finishes, and a sense of effortless sophistication.</p>
</div>
<div className='container mx-auto md:px-10 grid grid-cols-12 flex justify-between gap-4 mt-6 mb-18 px-3 py-7 rounded-2xl bg-[#F0F7FF]'>
  <div className='md:col-span-5 col-span-12 '>
  <p className='font-bold text-md italic'>Azure Sea View Room</p>
  <p className='mt-5'>Open, light-filled interiors paired with uninterrupted ocean views. Designed for quiet mornings and unhurried evenings.</p>
  <p className='text-sm md:text-[13px] mt-4'>45m²   King Bed   Sea View</p>

<div className='grid grid-cols-12 font-bold md:text-md text-sm gap-3 mt-5'>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>2+ Guests</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Free Wi-Fi</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Complimentary
Breakfast</p>
</div>

<div className='grid grid-cols-12 font-bold md:text-md text-sm gap-3 mt-5'>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Pool Access</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>Air Conditioning</p>
 <p className='md:col-span-4 col-span-6 flex gap-2 items-center'>King-size Bed</p>
</div>
 <p className='font-bold text-md gap-3 mt-5'>Gym</p>
 <p className='mt-5 text-[#1376C8] font-semibold md:text-md text-sm'>From ₦40,000/night</p>
 <button className='btn-primary mt-6'>
Explore Room
 </button>
</div>
<img className='md:col-span-7 col-span-12' src={deluxe2} alt="" />
</div>
</div>

</div>
<Footer />
    </div>
  )
}

export default Accomodation