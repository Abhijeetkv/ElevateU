import React from 'react'
import { assets } from '../../assets/assets'

const Companies = () => {
  return (
    <div className='py-8 sm:py-10 px-5 max-w-4xl mx-auto'>
      <p className='text-[10px] sm:text-xs text-gray-400 font-medium text-center uppercase tracking-widest'>
        Trusted by professionals from
      </p>
      <div className='flex flex-wrap items-center justify-center gap-5 sm:gap-8 md:gap-14 mt-5 sm:mt-6 
                      opacity-40 grayscale hover:grayscale-0 hover:opacity-80 
                      transition-all duration-700'>
        <img src={assets.microsoft_logo} alt="microsoft" className='w-14 sm:w-16 md:w-24' />
        <img src={assets.walmart_logo} alt="walmart" className='w-14 sm:w-16 md:w-24' />
        <img src={assets.accenture_logo} alt="accenture" className='w-14 sm:w-16 md:w-24' />
        <img src={assets.adobe_logo} alt="adobe" className='w-14 sm:w-16 md:w-24' />
        <img src={assets.paypal_logo} alt="paypal" className='w-14 sm:w-16 md:w-24' />
      </div>
    </div>
  )
}

export default Companies