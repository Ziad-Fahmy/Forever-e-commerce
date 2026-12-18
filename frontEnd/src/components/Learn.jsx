import React from 'react'
import { assets } from '../assets/assets'

const Learn = () => {
    return (
        // Hero section
        <div className='flex flex-col border border-gray-400 sm:flex-row'>
            {/* left */}

            <div className='w-full sm:w-1/2 flex items-center 
            justify-center py-10 sm:py-0 '>
                <div className='text-[#414141]'>
                    <div className='flex items-center gap-2 '>
                        <p className='w-8 md:w-11 h-0.5 bg-[#414141]'></p>
                        <p className='font-medium text-xs md:text-base
                    '>OUR BESTSELLERS</p>
                    </div>
                    <h1 className='text-2xl sm:py-3 lg:text-5xl leading-relaxed prata-regular'>LATEST ARRIVALS</h1>
                    <div className='flex items-center sm:py-3 gap-2 leading-relaxed prata-regular'>
                        <p className='flex flex-col font-semibold text-sm sm:text-base
                    '>SHOP NOW</p>
                        <p className='font-semibold w-8 md:w-11 h-0.5 bg-[#414141]'></p>
                    </div>
                </div>

            </div>


            {/* right */}
            <img src={assets.hero_img} alt="" className='sm:w-1/2' />
        </div>
    )
}

export default Learn