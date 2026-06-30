import React from 'react'
import story1 from '../images/story-1.png'
import story2 from '../images/story-2.png'
import story3 from '../images/story-3.png'


const GuestStories = () => {
  return (
    <div className='container mx-auto px-4 mt-24 flex flex-col gap-6'>

<div className='flex flex-col gap-3'>
  <p className='font-bold text-2xl italic'>Guest Stories</p>
  <p>Real guests, real stays, testimonials curated for quick reads.</p>
</div>

<div className='grid grid-cols-12 gap-5'>

<div className='md:col-span-4 col-span-12 gap-3 flex items-center px-4 py-5 bg-white rounded-2xl shadow shadow-2xl'>
<img className='' src={story1} alt="" />
<div className='flex flex-col gap-3'>
  <p className='font-bold'>Amaka O.</p>
  <p className='md:text-md text-sm '>Lovely stay. staff were kind and the food is excellent. Favorite boutique hotel in Ondo.</p>
</div>
</div>

<div className='md:col-span-4 col-span-12 gap-3 flex items-center px-4 py-5 bg-white rounded-2xl shadow shadow-2xl'>
<img className='' src={story2} alt="" />
<div className='flex flex-col gap-3'>
  <p className='font-bold'>Kola T.</p>
  <p className='md:text-md text-sm' >Perfect for business trips, quiet rooms and fast Wi‑Fi. Will return.</p>
</div>
</div>

<div className='md:col-span-4 col-span-12 gap-3 flex items-center px-4 py-5 bg-white rounded-2xl shadow shadow-2xl'>
<img className='' src={story3} alt="" />
<div className='flex flex-col gap-3'>
  <p className='font-bold'>Lisa M.</p>
  <p className='md:text-md text-sm' >Great rooftop bar and the staff recommended amazing local spots. Highly recommend.</p>
</div>
</div>

</div>

    </div>
  )
}

export default GuestStories