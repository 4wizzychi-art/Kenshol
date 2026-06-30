import React from 'react'
import logo from "../images/footer-logo.png";
import { IonIcon } from '@ionic/react';
import { logoFacebook, logoInstagram, logoTiktok, logoTwitter } from 'ionicons/icons';


const Footer = () => {
  return (
    <div className='bg-[#424141]'>

<div className='container mx-auto px-4 py-8 grid grid-cols-12 md:gap-25 gap-6 mt-20'>

<div className='md:col-span-3 col-span-6 flex flex-col gap-4 justify-center'>
  <img className='w-40 ' src={logo} alt="" />
  <h2 className='text-[#949292] md:text-[16px] text-sm font-semibold'>1970 by K-Signature<br />Ikoyi, Lagos</h2>
  <div className='flex gap-2 text-[18px] text-[#1376C8]'>
   <IonIcon className='text-[17px]' icon={logoFacebook} />
     <IonIcon icon={logoTiktok} />
       <IonIcon icon={logoTwitter} />
         <IonIcon icon={logoInstagram} />
  </div>
</div>

<div className='md:col-span-3 col-span-6 flex flex-col gap-4'>
<h2 className='text-[#1376C8] md:text-[20px] text-sm  font-bold'>Quick Links</h2>
<ul className='text-[#949292] md:text-[16px] text-sm font-semibold'>
  <li>Home</li>
  <li>Accomodation</li>
  <li>Meetings & Events</li>
  <li>Terms & Conditions</li>
  <li>Contact</li>
</ul>
</div>

<div className='md:col-span-3 col-span-6 md:justify-start justify-center flex flex-col gap-4'>
<h2 className='text-[#1376C8] md:text-[20px] text-sm  font-bold'>Support</h2>
<ul className='text-[#949292] md:text-[16px] text-sm font-semibold'>
  <li>Help Center</li>
  <li>FAQs</li>
  <li>Terms & Conditions</li>
  <li>Privacy Policy</li>

</ul>
</div>

<div className='md:col-span-3 col-span-12 flex flex-col gap-4'>
<h2 className='text-[#1376C8] md:text-[20px] text-sm  font-bold'>Contact</h2>
<ul className='text-[#949292] md:text-[16px] text-sm font-semibold'>
  <li className=''>Email: kenshol1970@gmail.com</li>
  <li>Phone: +234 907 154 0381</li>
</ul>
</div>

</div>

    </div>
  )
}

export default Footer