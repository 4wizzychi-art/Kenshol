import React from 'react'
import Navbar from '../components/Navbar'
import Carousel from '../components/Carousel'
import { IonIcon } from '@ionic/react'
import { star } from 'ionicons/icons'
import mastercard from '../images/logos_mastercard.png'
import token from '../images/token-branded_card.png'
import Check from '../components/Check'
import Guest from '../components/guest'
import Rooms from '../components/Rooms'
import Gallery from '../components/Gallery.jsx'
import GuestStories from '../components/GuestStories'
import Footer from '../components/Footer'

const Homepage = () => {
  return (
<>
<div className=' bg-[#F0F7FF]'>
       <Navbar />
 <div className='container mx-auto px-4 flex gap-8 justify-between items-center pt-9 md:flex-row flex-col'>
<div className=' md:w-[55vw] w-[95vw]'>
    <Carousel />
</div>
  <div className=' flex flex-col gap-5'>
    <p className='md:text-2xl text:sm font-bold text-blue-700'>WELCOME TO 1970</p>
    <p className='md:text-2xl mt-3 text:sm font-bold'>Where timeless design meets warm, modern service.</p>
    <p className='md:text-sm leading-loose text:sm'>1970 by K-Signature is a boutique haven in Ondo designed for travelers who value craft, comfort, and local discovery. Book direct for exclusive perks and access to local experiences curated by our team.</p>
    <div className='flex gap-3'>
      <button className='btn-primary'>
        Check Avaliability
      </button>

       <button className='btn-secondary'>
      Explore Rooms
      </button>
    </div>

<div className='flex gap-3 items-center'>
  <p className='p-3 rounded-[50%] bg-white w-fit '>4.6</p>
<div className='flex gap-1'>
  <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
    <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
  <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
  <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
  <IonIcon icon={star} className="text-yellow-300 text-[18px]" />
</div>
</div>

<div className='flex gap-4 md:flex-row flex-col md:items-center items-start justify-between'> 
  <p >Secure payments • Free <br /> cancel • Best rate</p>
  <div className='flex gap-4 items-center'>
    <p>Trusted By:</p>
    <div className='flex gap-2 items-center'>
<img src={mastercard} alt="" className='w-fit h-fit' />
<img src={token} alt=""className='w-fit h-fit' />
    </div>
  </div>
</div>
  </div>
 </div>

<div className='container mx-auto px-4'>
  <Check />
</div>
<Guest />
<Rooms />
<div className="overflow-hidden container mx-auto px-4 my-5">
  <div className="flex w-max animate-marquee">
    <h2 className="whitespace-nowrap mr-16 text-black font-semibold">
      Book direct — Best rate guarantee plus complimentary early check-in subject to availability.
    </h2>

    <h2 className="whitespace-nowrap mr-16 text-black font-semibold">
      Book direct — Best rate guarantee plus complimentary early check-in subject to availability.
    </h2>

 <h2 className="whitespace-nowrap mr-16 text-black font-semibold">
      Book direct — Best rate guarantee plus complimentary early check-in subject to availability.
    </h2>

  </div>

</div>
<Gallery />
<GuestStories />
</div>
<Footer />
</>
  )
}

export default Homepage