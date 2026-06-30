import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import pic1 from '../images/carousel-1.png'
import pic2 from '../images/carousel-2.png'
import pic3 from '../images/carousel-3.png'
import pic4 from '../images/carousel-4.png'

const Carousel = () => {
  return (
    <Swiper
     className="w-full overflow-hidden"
      modules={[EffectFade, Autoplay]}
      effect="fade"
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
      loop={true}
    >
<div >
  <SwiperSlide className='relative'>

   <img src={pic1} alt="" className="relative  h-[55vh] md:w-[55vw] rounded-none md:h-[90vh] " />

<div className='overlay'></div>

<div className="absolute bottom-6 left-3 md:bottom-10 md:left-5 text-white max-w-xs md:max-w-xl">
  <h1 className="text-2xl md:text-5xl lg:text-4xl font-bold">
    Timeless Luxury, Modern Comfort
  </h1>

  <p className="mt-2 md:mt-4 text-[10px] md:text-[16px]">
    Discover boutique hospitality in Ondo where signature design,
    curated details, and warm service define every stay.
  </p>

  <button className='btn-primary mt-3'>
    Explore Rooms
  </button>
  <p className='mt-3 text-[10px] text-sm'>From ₦38,000/night • Best Rate Guaranteed</p>
</div>

</SwiperSlide>

<SwiperSlide className='relative'>
  <img src={pic2} alt="" className="h-[55vh] md:w-[55vw] rounded-none md:h-[90vh]" />

<div className='overlay'></div>


<div className="absolute bottom-6 left-3 md:bottom-10 md:left-5 text-white max-w-xs md:max-w-xl">
  <h1 className="text-2xl md:text-5xl lg:text-4xl font-bold">
 Taste Lagos, Curated by Our Chefs
  </h1>

  <p className="mt-2 md:mt-4 text-[10px] md:text-[16px]">
From signature tasting menus to rooftop cocktails, enjoy flavours inspired by the city’s vibrant energy.
  </p>

  <button className='btn-primary mt-3'>
  Reserve Dining
  </button>
  <p className='mt-3 text-[10px] text-sm'>Breakfast Included for Direct Bookings</p>
</div>
</SwiperSlide>

<SwiperSlide className='relative'>
 
   <img src={pic3} alt="" className="h-[55vh] md:w-[55vw] rounded-none md:h-[90vh]" />

<div className='overlay'></div>


<div className="absolute bottom-6 left-3 md:bottom-10 md:left-5 text-white max-w-xs md:max-w-xl">
  <h1 className="text-2xl md:text-5xl lg:text-4xl font-bold">
Wake Up to Comfort, Crafted for You  </h1>

  <p className="mt-2 md:mt-4 text-[10px] md:text-[16px]">
Premium linens, intelligent lighting, rainfall showers, and spaces designed to calm, inspire, and restore.  </p>

  <button className='btn-primary mt-3'>
View Suites
  </button>
  <p className='mt-3 text-[10px] text-sm'>Deluxe King • Premier Suite • Twin Comfort</p>
</div>

</SwiperSlide>

<SwiperSlide className='relative'>
  <img src={pic4} alt="" className="h-[55vh] md:w-[55vw] rounded-none md:h-[90vh]" />

<div className='overlay'></div>


<div className="absolute bottom-6 left-3 md:bottom-10 md:left-5 text-white max-w-xs md:max-w-xl">
  <h1 className="text-2xl md:text-5xl lg:text-4xl font-bold">
Stay More, Save More
 </h1>

  <p className="mt-2 md:mt-4 text-[10px] md:text-[16px]">
Unlock discounts, weekend bonuses, and members-only perks when you book directly through our website.
 </p>

  <button className='btn-primary mt-3'>
View Offers
  </button>
  <p className='mt-3 text-[10px] text-sm'>Up to 15% Off • Free Early Check-In • Flexible Cancellation

  </p>
</div> 

</SwiperSlide>
</div>

   </Swiper>
  )
}

export default Carousel