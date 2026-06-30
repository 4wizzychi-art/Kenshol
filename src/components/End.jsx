import React from 'react'
import end from '../images/offer-end.png'

const End = () => {
  return (
    <div className='relative mt-10 '>
<img className='w-full h-[40vh] md:h-[60vh] overflow-hidden' src={end} alt="" />
<div className='absolute inset-0 bg-black/40 ' />
  <div className='absolute bottom-5 left-5 flex flex-col  text-white '>
<p className='text-md mt-5 font-bold'>Stay Tuned for updates and amazing  offers</p>
<p className='md:text-3xl text-md max-w-[200px] leading-snug mb-3 my-2'>Sign up for our newsletter to receive our news, deals and special offers.</p>
<button className='btn-primary me-4 max-w-24'> Subscribe</button>
</div>
    </div>
  )
}

export default End