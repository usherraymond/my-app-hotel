import Image from 'next/image'
import React from 'react'
import { assets } from '@/assets/assets'


const Footer = () => {
  return (
    <div className="flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center">
        <Image src={assets.logo} alt='' width={120} className="w-20"/>
        <p className="text-sm text-white ">ALL right reserved. Copyright @Hotel</p>
        <div className="flex">
           <Image src={assets.facebook_icon} alt="" width={40}/>
           <Image src={assets.google_icon} alt="" width={40}/>
           <Image src={assets.twitter_icon} alt="" width={40}/>
        </div>
    </div>
  )
}

export default Footer