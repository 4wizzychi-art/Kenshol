import React from 'react'
import { IonIcon } from '@ionic/react'
import { star } from 'ionicons/icons'

const Check = () => {
  return (
    <div className='grid grid-cols-12 gap-6 my-7 '>

<div className='px-3 md:col-span-7 col-span-12 rounded-2xl bg-white shadow-xl shadow-[#85AFD280] pb-8 pt-6 px-4 '>
<div className='gap-4'>
  <h1 className='font-bold md:text-3xl text-md'>
  Check avaliability
</h1>
<p className='text-sm'>Secure online booking  flexible rates available.</p>
</div>

<div className='mt-4'>
  <form className="w-full">
  <label className="block text-sm text-gray-500 mb-1">
    Room
  </label>

  <select
    className="
      w-full
      border border-gray-300
      rounded-xl
      px-3 py-3
      bg-white
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
    "
  >
    <option>Deluxe Room — ₦40,000/night</option>
    <option>Executive Room — ₦55,000/night</option>
    <option>Presidential Suite — ₦120,000/night</option>
  </select>
</form>
</div>

<div className=' mt-4 flex justify-between md:flex-row flex-col'>
  <form>
  <label className="block text-sm text-gray-500 mb-1">
    Check-in
  </label>

  <input
    type="date"
    className="
      md:w-[24vw]
      w-full
      border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
    "
  />
</form>

<form>
  <label className="block text-sm text-gray-500 mb-1">
    Check-out
  </label>

  <input
    type="date"
    className="
md:w-[25vw]
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
    "
  />
</form>
</div>

<div className='mt-4 flex md:flex-row flex-col justify-between'>
  <div>
  <label className="block text-sm text-gray-500 mb-1">
    Guests
  </label>

  <select className="
  md:w-[24vw]
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
  ">
    <option>1 Guest</option>
    <option>2 Guests</option>
    <option>3 Guests</option>
    <option>4 Guests</option>
    <option>5+ Guests</option>
  </select>
</div>
<div>
  <label className="block text-sm text-gray-500 mb-1">
    Promo Code
  </label>

  <input
    type="text"
    placeholder="Enter promo code"
   className="
  md:w-[25vw]
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
  "
  />
</div>
</div>


<div className='mt-4 flex md:flex-row flex-col justify-between ms-[-12px] me-[-12px]'>
  <div className="
  md:w-[45vw]
      w-full
      rounded-xl
       bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
  ">
  <label className="block text-sm text-gray-500 mb-1">
    Currency
  </label>

  <select className="w-full border border-gray-300 rounded-xl px-3 py-3">
    <option value="NGN">₦ NGN (Nigerian Naira)</option>
    <option value="USD">$ USD (US Dollar)</option>
    <option value="EUR">€ EUR (Euro)</option>
    <option value="GBP">£ GBP (British Pound)</option>
  </select>
</div>

<div    className="
  md:w-[20vw]
      w-full
      rounded-xl
      bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
  ">
  <label className="block text-sm text-gray-500 mb-1">
    Nights
  </label>

  <input
    type="number"
    min="1"
    placeholder="1"
    className="w-full border border-gray-300 rounded-xl px-3 py-3"
  />
</div>

</div>

<div>
  <label className="mt-4 block text-sm text-gray-500 mb-1">
    Estimated Total
  </label>

  <div className="bg-cyan-700/60 text-white rounded-xl px-4 py-3 flex justify-between">
    <span>Estimated total</span>
    <span>₦0</span>
  </div>
</div>

    <div className='mt-4 flex gap-3'>
      <button className='btn-primary'>
       Reserve Now
      </button>

       <button className='btn-secondary'>
 Request Quote
      </button>
    </div>

</div>

<div className='flex flex-col gap-2 md:col-span-5 col-span-12'>

<div className='rounded-2x
 rounded-2xl 
 md:text-[17px] 
 text-sm bg-white
  shadow-md shadow-black/20
   pb-8 pt-6 px-6
   flex flex-col gap-6'>
  <p className='font-bold md:text-[17px] text-sm '>Check Avaliability</p>
  <p className='md:text-[17px] text-sm'>Plan your stay with flexible cancellation & direct booking perks.</p>
  <p className='font-bold md:text-[17px] text-sm '>Every stay includes:</p>

  <div className='flex flex-col gap-3'>

    <div className='flex gap-2 '>
      <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
      <p className='text-[#949292] md:text-[17px] text-sm '>Complimentary breakfast for direct bookings</p>
    </div>

 <div className='flex gap-2 '>
      <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
      <p className='text-[#949292] md:text-[17px] text-sm'>Free high-speed Wi-Fi in all rooms</p>
    </div>

     <div className='flex gap-2 '>
      <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
      <p className='text-[#949292] md:text-[17px] text-sm '>24/7 concierge & support</p>
    </div>

     <div className='flex gap-2 '>
      <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
      <p className='text-[#949292] md:text-[17px] text-sm'>Early check-in when available</p>
    </div>

     <div className='flex gap-2 '>
      <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
      <p className='text-[#949292] md:text-[17px] text-sm '>Secure payment & instant confirmation</p>
    </div>
  </div>



</div>
<div className='rounded-2x rounded-2xl 
 md:text-[17px] 
 text-sm bg-white
 shadow-md shadow-black/20
pb-8 py-14 px-6
 h-full
 flex md:flex-row flex-col
 ites-center
 justify-center
 gap-4'>
  <IonIcon icon={star} className="text-yellow-300 md:text-8xl text-[18px] " />
 <div className='flex flex-col gap-3 '>
    <p className='text-2xl font-extrabold'>Guest Favourite</p>
    <p className='text-[#949292] md:text-[17px] text-sm '>Rated 4.6/5 by travelers for cleanliness, comfort, and hospitality. Your perfect stay starts here.</p>
  </div>
</div>
</div>

    </div>
  )
}

export default Check