import React from 'react'
import Navbar from '../components/Navbar'
import Values from '../components/Values'
import start from '../images/about-start.png'
import Journey from '../components/Journey'
import Gallerypic from '../components/Gallerypic'
import GuestStories from '../components/GuestStories'
import Guest from '../components/guest'
import Choice from '../components/Choice'
import Footer from '../components/Footer'
import Explore from '../components/Explore'

const About = () => {
  return (
    <div className='bg-[#F0F7FF]'>
      <Navbar />
<div className='container'>
<div className='grid grid-cols-12 items-center md:gap-10 gap-5 mt-8'>
  <div className='md:col-span-5 col-span-12 flex flex-col md:gap-20 gap-10'>
    <div className='flex flex-col gap-3'>
      <p className='md:text-4xl text-md font-bold mb-5 italic'>Our Story</p>
      <p className='text-sm'>A contemporary boutique hotel rooted in culture, crafted for modern travellers, and designed with the warmth of Ondo hospitality. 1970 by K-Signature blends timeless aesthetics with the intentional comfort expected by today’s guests.</p>
      </div>
    <div className='flex flex-col gap-3'>
      <p className='md:text-2xl text-md font-bold mb-5'>Where it all began</p>
      <p className='text-sm'>Inspired by the evolving spirit of Ondo and the refined charm of its lifestyle, 1970 by K-Signature offers an elevated stay that feels both familiar and distinctly premium. Our design philosophy draws from the 1970 era, a time rich with cultural shifts, artistry, and bold character. The result is a boutique experience that blends nostalgia with modern luxury, from curated interiors to signature dining and thoughtful service.</p>
      </div>
  </div>

<img className='md:col-span-7 col-span-12' src={start} alt="" />

</div>
<Values />

<div className='md:w-3/5 w-fit md:mt-30 mt-9'>
        <p className='font-bold text-2xl italic mb-5'>Our Values</p>
        <p className='text-sm'>1970 by K-Signature is built on the belief that luxury is found in intention — from the way a space feels when you walk in, to the small comforts that make a stay memorable. Every detail carries purpose, every experience is designed to feel effortless.</p>
</div>

<div className='grid grid-cols-12 gap-5 mt-10'>
  <div className='md:col-span-6
   col-span-12
    px-5 py-4
     bg-[#fcfbfb] 
     shadow
    shadow-xl shadow-black/10
     rounded-3xl'>
    <p className='text-2xl mb-6'>Intentional Space</p>
    <p>Lighting, textures, and atmosphere work together to create harmony from our suites to our dining areas and lounge spaces.</p>
  </div>

    <div className='md:col-span-6
     col-span-12 
     px-5 py-4
    bg-[#fcfbfb] 
    shadow
    shadow-xl shadow-black/10
      rounded-3xl'>
    <p className='text-2xl mb-6'>Effortless Comfort</p>
    <p>We design experiences that feel natural intuitive amenities, smart room layouts, and services that anticipate your needs.</p>
  </div>
</div>
<Journey />
<Gallerypic />
<Choice />
<Explore />
</div>
<Footer />

  </div>
  )
}

export default About