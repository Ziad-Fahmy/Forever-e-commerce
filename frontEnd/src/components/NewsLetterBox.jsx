import React, { useState } from 'react'

const NewsLetterBox = () => {

    const onSubmitHandler = (e) =>{
        e.preventDefault();
        alert('Your are subscribed successfully');
    }

  return (
    <div className='text-center' data-aos='fade-up'>
        <p className='text-2xl font-medium text-gray-800'>
            Subscribe now & Get <span className='text-gray-700 font-medium '>20% Off</span> 
        </p>
        <p className='text-gray-400 mt-3 '>
            Receive the latest news and updates directly in your inbox.
        </p>
        <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 text-gray-400'
        onSubmit={onSubmitHandler}>
            <input className='w-full sm:flex-1 outline-none'
            type="email" placeholder='Enter your email'/>
            <button className='bg-black font-bold text-white text-xs px-10 py-4 cursor-pointer' 
            type='submit'>
                SUBSCRIBE
            </button>
        </form>
    </div>
  )
}

export default NewsLetterBox