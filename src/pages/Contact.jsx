import React from 'react'
import Navbar from '../components/Navbar'
import { IonIcon } from '@ionic/react'
import { logoFacebook, logoInstagram, logoTwitter, logoWhatsapp } from 'ionicons/icons'
import map from '../images/contact-map.png'
import Explore from '../components/Explore'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <div className='bg-[#F0F7FF]'>
      <Navbar />
<div className='container'>
 <div className='grid grid-cols-12 mt-6'>
        <div className='md:col-span-5 col-span-12 flex flex-col gap-3'>
      <p className='md:text-4xl text-md font-bold mb-3 italic'>Let's Connect</p>
      <p className='text-sm'>Whether you're planning your stay, hosting an event, or simply have a question, the 1970 Concierge Team is here 24/7 to assist you. Reach out using any channel below.</p>
      </div>
</div>
<div className='grid grid-cols-12 gap-6'>
<div className='px-5 py-7
 bg-white
  md:col-span-6
   col-span-12 '>
<p className='font-bold text-2xl mb-5'>Contact Information</p>
<div className='border border-5px  w-full border-black/40 mb-5' />

<div className='flex flex-col mb-7'>
  <p className='text-sm'>Phone</p>
  <p className='text-sm text-cyan-700'>+234811334400</p>
</div>

<div className='flex flex-col mb-7'>
  <p className='text-sm'>E-mail</p>
  <p className='text-cyan-700 text-sm'>info@1970.com</p>
</div>

<div className='flex flex-col mb-7'>
  <p className='text-sm'>Location</p>
  <p className='text-cyan-700 text-sm'>1 1970 close, by Amotekun Office, GRA, Igbokoda, Ilaje LGA, Ondo State </p>
</div>

<div className='flex gap-3 mb-7'>
  <p className='text-sm'>Socials:</p>
  <div className='flex gap-2 text-black text-[23px]'>
    <IonIcon icon={logoWhatsapp} />
     <IonIcon icon={logoInstagram} />
      <IonIcon icon={logoTwitter} />
           <IonIcon icon={logoFacebook} />
  </div>
</div>

<img className='w-fit' src={map} alt="" />

</div>

<div className='px-5 py-7
 bg-white
  md:col-span-6
   col-span-12 '>
<p className='font-bold text-2xl mb-5'>Send Us A Message</p>
<div className='border border-5px  w-full border-black/40 mb-5' />

<div className='mb-5'>
  <label className="block text-sm text-gray-500 mb-1">
 Name
  </label>

  <input
    type="text"
    placeholder="Your full name"
   className="
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
         transition duration-300 ease-in-out
  "
  />
</div>

<div className='mb-5'>
  <label className="block text-sm text-gray-500 mb-1">
  Email
  </label>

  <input
    type="text"
    placeholder="email@gmail.com"
   className="
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
         transition duration-300 ease-in-out
  "
  />
</div>

<div className='mb-5'>
  <label className="block text-sm text-gray-500 mb-1">
    Phone(Optional)
  </label>

  <input
    type="number"
    placeholder="Enter promo code"
   className="
 
      w-full
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
      transition duration-300 ease-in-out  "
  />
</div>

<div className='mb-5'>
  <label className="block text-sm text-gray-500 mb-1">
      Message
  </label>

  <input
    type="textarea"
    placeholder="How can we assist you?"
   className="
 
      w-full
      h-40
  border border-gray-300
      rounded-xl
            bg-white
      px-3 py-3
      focus:outline-none 
      focus:ring-2
      focus:ring-cyan-500
      transition duration-300 ease-in-out  "
  />
</div>

<button className='btn-primary'>
Send Message
</button>

</div>

</div>
<Explore />
 
</div>
<Footer />
    </div>
  )
}

export default Contact