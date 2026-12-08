import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
const Footer = () => {
    return (
        <div data-aos='fade-up' data-aos-once='false'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] 
        gap-8 sm:gap-14 my-10 mt-16 sm:mt-40 text-sm '>
                <div className=''>
                    <img src={assets.logo} alt="Logo-img"
                        className='mb-5 w-32' />
                    <p className='w-full md:w-2/3 text-gray-600'>
                        Forever is a modern online clothing store. Browse our latest
                        collection and best sellers, from timeless classics to modern
                        designs, and enjoy a simple shopping experience — from
                        discovering products to checkout, all in one place.
                    </p>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>
                        COMPANY
                    </p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <Link className='transition-all duration-1000 hover:delay-1000 hover:underline'
                            to='/'>Home</Link>
                        <Link className='transition-all duration-1000 hover:delay-1000 hover:underline'
                            to='/about'>About us</Link>
                        <Link className='transition-all duration-1000 hover:delay-1000 hover:underline' to='/delivery'>Delivery</Link>
                        <Link className='transition-all duration-1000 hover:delay-1000 hover:underline' to='/privacy'>Privacy Policy</Link>
                    </ul>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>
                        GET IN TOUCH
                    </p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+20-1018146104</li>
                        <li>forever@email.com</li>
                    </ul>
                </div>
            </div>
            <div className=''>
                <hr className='text-gray-400 font-bold border-t border-gray-400'/>
                <p className='py-5 text-sm text-center'>Cpyright 2026@ forever.com -All Right Reserved.</p>
            </div>
        </div>
    )
}

export default Footer