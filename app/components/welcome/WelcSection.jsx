import React from 'react'
import ImagesCont from './ImagesCont'

const WelcSection = () => {
  return (
    <section className='w-full h-[70vh] flex flex-row justify-center items-center gap-20  rounded-xl p-10'>
      <div className='w-1/2 h-full text-white flex flex-col justify-center'>
      <h2 className='text-3xl'>Welcome to </h2>
        <h1 className='text-7xl font-bold mb-5'>MedConnect</h1>
        <p className='text-1xl text-gray-200 mt-10'>Because Forgetting is not a good habit.</p>

      </div>
        <ImagesCont w="w-[500px]" h="h-[500px]" />
    </section>
  )
}

export default WelcSection