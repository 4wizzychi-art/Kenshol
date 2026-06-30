import React from 'react'
import Navbar from '../components/Navbar'
import bg from '../images/offer-bg.png'
import offer1 from '../images/offer-1.png'
import offer2 from '../images/offer-2.png'
import offer3 from '../images/offer-3.png'
import offer4 from '../images/offer-4.png'
import offer5 from '../images/offer-5.png'
import offer6 from '../images/offer-6.png'
import Footer from '../components/Footer'
import End from '../components/End'

const offersData = [
  {
    id: 1, 
    src: offer1,
    head: "Room Offers",
    bold: "Stay More, Save More",
    body: "Exclusive rates for meetings, conferences, and private events hosted at any 1970 Group venue.",
    limit: "Valid till Dec 31",
    button: "View offer"
  },
  {
    id: 2,  
    src: offer2, 
    head: "Dining",
    bold: "Signature Buffet Nights",
    body: "Indulge in our carefully curated buffet experience featuring continental and local favourites.",
    limit: "Fridays & Sundays",
    button: "Reserve"
  },
  {
    id: 3,  
    src: offer3, 
    head: "Couples",
    bold: "Romance Retreat",
    body: "A refined escape for two with breakfast, late checkout, and curated in-room touches.",
    limit: "Limited slots",
    button: "Book now"
  },
  {
    id: 4,  
    src: offer4, 
    head: "Events",
    bold: "Meetings & Events Deal",
    body: "Exclusive rates for meetings, conferences, and private events hosted at any 1970 Group venue.",
    limit: "Group bookings only",
    button: "Enquire"
  },
  {
    id: 5,  
    src: offer5,
    head: "Weekend",
    bold: "Weekend escape",
    body: "Special weekend-only rates crafted for quick luxury getaways and relaxed city escapes.",
    limit: "Fridays & Sundays",
    button: "Explore"
  },
  {
    id: 6,  
    src: offer6,
    head: "Loyalty",
    bold: "Returning Guest Privilege",
    body: "Enjoy exclusive benefits and preferential rates as a valued returning guest of the 1970 Group.",
    limit: "Limited slots",
    button: "Unlock"
  }
]

const Offers = () => {
  return (
    <div className='bg-[#F0F7FF] '>
      <Navbar />
      
 
      <div className='relative w-full h-[40vh] md:h-[60vh] overflow-hidden'>
        <img src={bg} alt="Offers Banner" className="w-full h-full object-cover" />
        <div className='bg-black/50 absolute inset-0'></div>
        <div className='absolute inset-0 text-white flex flex-col items-center justify-center p-4 text-center'>
          <p className='font-bold text-2xl md:text-5xl mb-2 tracking-wide'>
            Discounts and Offers
          </p>
          <p className='text-sm md:text-lg text-gray-200 max-w-xl'>
            Get amazing discounts and promos running on 1970
          </p>
        </div>
      </div>

      
      <div className='container mx-auto px-4 mt-12'>
        <div className='flex flex-col mb-10 max-w-2xl'>
          <p className='font-bold italic text-2xl md:text-3xl mb-3 text-gray-800'>Your Stay, Refined</p>
          <p className='text-gray-600'>Thoughtfully curated offers designed to elevate your stay, dining, and celebrations across the 1970 Group.</p>
        </div>

   
        <div className='grid grid-cols-12 gap-6'>
          {offersData.map((offer) => (
            <div 
              key={offer.id} 
              className='md:col-span-4 sm:col-span-6 col-span-12 pt-4 pb-10 px-4 bg-white rounded-2xl shadow-sm flex flex-col justify-between border border-gray-100'
            >
              <div>
          
                <div className='w-full h-48 overflow-hidden rounded-xl mb-10'>
                  <img src={offer.src} alt={offer.bold} className="" />
                </div>

             
                <span className='bg-gray-500/40 px-3 py-2 rounded-3xl '>
                  {offer.head}
                </span>

           
                <p className='mt-6 font-bold text-lg text-gray-900 mb-2'>
                  {offer.bold}
                </p>

  
                <p className='mt-6 text-gray-600 md:text-md text-sm leading-relaxed mb-4'>
                  {offer.body}
                </p>
              </div>

     
              <div className='mt-6 flex items-center justify-between gap-3 pt-4 border-t border-gray-50 mt-auto'>
                <p className='mt-6 text-xs font-medium text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md'>
                  {offer.limit}
                </p>
                <button className='btn-primary mt-6'>
                  {offer.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <End />
      <Footer />
    </div>
  )
}

export default Offers
