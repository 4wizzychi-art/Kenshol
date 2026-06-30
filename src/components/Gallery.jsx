import React from 'react'
import gallery from '../images/gallery.png'

const Gallery = () => {
  return (
<div className='bg-white'>
<div className='container mx-auto flex-col px-4 py-6 '>
  <p className='text-2xl font-bold mt-3 italic'>Gallery</p>
<p className='mt-3'>A visual tour of our rooms, dining, and local moments.</p>
<img className='w-fit h-fit mt-4' src={gallery} alt="" />
</div>

</div>
  )
}

export default Gallery